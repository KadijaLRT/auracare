const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const mainHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const publicHtml = fs.readFileSync(path.join(root, 'public', 'index.html'), 'utf8');
const mainApp = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const publicApp = fs.readFileSync(path.join(root, 'public', 'app.js'), 'utf8');
const swCode = fs.readFileSync(path.join(root, 'public', 'sw.js'), 'utf8');
const apiCode = fs.readFileSync(path.join(root, 'api', 'analyze.js'), 'utf8');

test('root and public HTML and JS stay identical', () => {
  assert.equal(mainHtml, publicHtml);
  assert.equal(mainApp, publicApp);
});

test('app.js, sw.js, and api/analyze.js parse cleanly', () => {
  new vm.Script(mainApp);
  new vm.Script(swCode);
  const cjsApi = apiCode
    .replace(/export default async function handler/, 'async function handler')
    .replace(/export default handler;?/, '');
  new vm.Script(cjsApi);
});

test('no literal backspace characters or malformed onclick attributes exist', () => {
  assert.equal(mainHtml.includes('\x08'), false);
  assert.equal(mainApp.includes('\x08'), false);
  assert.equal(apiCode.includes('\x08'), false);
  assert.doesNotMatch(mainApp, /encodeURIComponent\([^)]+\)\)'[^'\n]+/);
});

test('routines are built exclusively from the Routines tab with 3 domain sub-tabs', () => {
  assert.match(mainHtml, /id="tab-routines"[\s\S]*id="generateRoutineBtn"/);
  assert.doesNotMatch(mainHtml, /id="tab-checkin"[\s\S]*id="generateRoutineBtn"/);
  assert.match(mainHtml, /id="rtab-hair"/);
  assert.match(mainHtml, /id="rtab-skin"/);
  assert.match(mainHtml, /id="rtab-body"/);
});

test('product identity classifier isolates domains and never defaults unknown products to hair', () => {
  const fnStart = mainApp.indexOf('const PRODUCT_FUNCTION_SPECS');
  const fnEnd = mainApp.indexOf('function createBlankState()');
  assert.ok(fnStart > -1 && fnEnd > fnStart);
  const sandbox = { console };
  vm.runInNewContext(mainApp.slice(fnStart, fnEnd), sandbox);

  const unknownRes = sandbox.classifyProductIdentity({ name: 'Mystery Bottle X' });
  assert.equal(unknownRes.domain, 'unclassified');
  assert.equal(unknownRes.roleVerified, false);

  const skinCleanse = sandbox.classifyProductIdentity({ name: 'CeraVe Hydrating Facial Cleanser', domain: 'skin', category: 'Face Cleanser' });
  assert.equal(skinCleanse.domain, 'skin');
  assert.equal(skinCleanse.verifiedRole, 'skin_cleanse');
  assert.equal(skinCleanse.roleVerified, true);

  const bodyLotion = sandbox.classifyProductIdentity({ name: 'Eucerin Roughness Relief Lotion', domain: 'body', category: 'Body Lotion / Cream' });
  assert.equal(bodyLotion.domain, 'body');
  assert.equal(bodyLotion.verifiedRole, 'body_moisturize');
  assert.equal(bodyLotion.roleVerified, true);
});

test('lace melt spray, wig/braid care, and heat protectant maintain distinct functions', () => {
  const fnStart = mainApp.indexOf('const PRODUCT_FUNCTION_SPECS');
  const fnEnd = mainApp.indexOf('function createBlankState()');
  const sandbox = { console };
  vm.runInNewContext(mainApp.slice(fnStart, fnEnd), sandbox);

  const melt = sandbox.classifyProductIdentity({ name: 'Ebin New York Lace Melt Spray' });
  assert.equal(melt.verifiedRole, 'hair_wig_adhesive');

  const braidCare = sandbox.classifyProductIdentity({ name: 'Braid & Scalp Refresh Mist' });
  assert.equal(braidCare.verifiedRole, 'hair_wig_braid_care');

  const heatProt = sandbox.classifyProductIdentity({ name: 'CHI 44 Iron Guard Thermal Heat Protectant Spray' });
  assert.equal(heatProt.verifiedRole, 'hair_heat_protect');
  assert.notEqual(heatProt.verifiedRole, 'hair_bond_protein');
  assert.notEqual(heatProt.verifiedRole, 'hair_leave_in');
});

test('stockStatus excludes empty stash items from routine picks and surfaces restocks first', () => {
  const fnStart = mainApp.indexOf('const PRODUCT_FUNCTION_SPECS');
  const fnEnd = mainApp.indexOf('function saveState()');
  const sandbox = { console, window: {}, localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} } };
  vm.runInNewContext(mainApp.slice(fnStart, fnEnd), sandbox);

  const normalized = sandbox.normalizeState({
    inventory: [
      { id: '1', name: 'Olaplex No. 3 Hair Perfector', domain: 'hair', category: 'Bond Repair', stockStatus: 'empty' },
      { id: '2', name: 'Mizani Miracle Milk Leave-In Conditioner', domain: 'hair', category: 'Leave-In / Mist', stockStatus: 'low' },
      { id: '3', name: 'CeraVe Hydrating Facial Cleanser', domain: 'skin', category: 'Face Cleanser', stockStatus: 'INVALID_VAL' }
    ]
  });

  assert.equal(normalized.inventory[0].stockStatus, 'empty');
  assert.equal(normalized.inventory[1].stockStatus, 'low');
  assert.equal(normalized.inventory[2].stockStatus, 'in_stock');

  sandbox.state = normalized;
  const activeHair = sandbox.pickStashItemsForDomain('hair');
  assert.equal(activeHair.length, 1);
  assert.equal(activeHair[0].name, 'Mizani Miracle Milk Leave-In Conditioner');
  assert.equal(sandbox.findStashItemByKeyword('hair', /olaplex/i), null);

  const restockRecs = sandbox.getMissingStashRecommendations();
  assert.equal(restockRecs[0].name, 'Olaplex No. 3 Hair Perfector');
  assert.equal(restockRecs[0].price, 'Restock');
  assert.equal(restockRecs[1].name, 'Mizani Miracle Milk Leave-In Conditioner');
});
