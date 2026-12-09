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

test('root and public HTML and JS entry points stay identical', () => {
  assert.equal(mainHtml, publicHtml);
  assert.equal(mainApp, publicApp);
});

test('client app.js and service worker parse as valid JavaScript', () => {
  new vm.Script(mainApp);
  new vm.Script(swCode);
});

test('no literal backspace control characters or malformed onclick attributes exist', () => {
  assert.equal(mainHtml.includes('\x08'), false);
  assert.equal(mainApp.includes('\x08'), false);
  assert.equal(apiCode.includes('\x08'), false);
  assert.doesNotMatch(mainApp, /encodeURIComponent\([^)]+\)\)'[^'\n]+/);
});

test('routines are built exclusively from the Routines tab', () => {
  assert.match(mainHtml, /id="tab-routines"[\s\S]*id="generateRoutineBtn"/);
  assert.doesNotMatch(mainHtml, /id="tab-checkin"[\s\S]*id="generateRoutineBtn"/);
});
