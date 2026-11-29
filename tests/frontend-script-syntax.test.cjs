const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const mainHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const publicHtml = fs.readFileSync(path.join(root, 'public', 'index.html'), 'utf8');
const swCode = fs.readFileSync(path.join(root, 'public', 'sw.js'), 'utf8');
const apiCode = fs.readFileSync(path.join(root, 'api', 'analyze.js'), 'utf8');

function inlineScripts(html) {
  return [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)]
    .filter((match) => !/\bsrc\s*=/i.test(match[1]))
    .map((match) => match[2])
    .filter((body) => body.trim());
}

test('root and public app entry points stay identical', () => {
  assert.equal(mainHtml, publicHtml);
});

test('all inline application scripts parse as JavaScript', () => {
  const scripts = inlineScripts(mainHtml);
  assert.ok(scripts.length > 0, 'expected at least one inline application script');
  for (const script of scripts) new vm.Script(script);
});

test('service worker script parses as JavaScript', () => {
  new vm.Script(swCode);
});

test('no literal backspace control characters or malformed onclick strings exist', () => {
  assert.equal(mainHtml.includes('\x08'), false);
  assert.equal(apiCode.includes('\x08'), false);
  assert.doesNotMatch(mainHtml, /encodeURIComponent\([^)]+\)\)'[^'\n]+/);
});

test('store recommendation loader remains async', () => {
  assert.match(mainHtml, /\basync\s+function\s+fetchStoreRecommendations\s*\(/);
});

test('removed duplicate routine section does not return', () => {
  assert.doesNotMatch(mainHtml, /YOUR PRODUCTS CONSIDERED FOR THIS ROUTINE/i);
});
