'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const publicDir = path.join(__dirname, '..', 'public');
const required = [
  'index.html', 'resume/index.html', 'archives/index.html',
  'search.xml', 'css/style.css', 'js/jquery.min.js',
  'js/jquery-3.4.1.min.js', 'js/script.js',
  'fancybox/jquery.fancybox.min.js', 'fancybox/jquery.fancybox.min.css'
];
for (const file of required) {
  assert.ok(fs.statSync(path.join(publicDir, file)).size > 0, 'Empty file: ' + file);
}
const jquery = fs.readFileSync(path.join(publicDir, 'js/jquery.min.js'));
const compatibilityAlias = fs.readFileSync(path.join(publicDir, 'js/jquery-3.4.1.min.js'));
assert.deepEqual(jquery, compatibilityAlias, 'Legacy jQuery alias must not serve old code');
assert.match(jquery.toString('utf8', 0, 100), /jQuery v3\./);
assert.ok(!jquery.toString('utf8', 0, 100).includes('v3.4.1'));
assert.ok(!fs.existsSync(path.join(publicDir, '_config.yml')), 'Private configuration included');
assert.ok(!fs.existsSync(path.join(publicDir, '_admin-config.yml')), 'Admin configuration included');
console.log('Static site smoke check passed.');
