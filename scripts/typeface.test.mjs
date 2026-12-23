import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const LINK = '<link rel="stylesheet" href="https://flisk.si/assets/fonts/flisk-sans.css?v=1">';

// index.html is the only page. GitHub Pages sets no headers and the page has no CSP meta tag.
test('index.html links the shared Flisk Sans stylesheet before its own styles', () => {
  assert.equal(html.split(LINK).length - 1, 1);
  assert.ok(html.indexOf(LINK) < html.indexOf('<style>'));
});

test('text is Flisk Sans, headlines 450 with -0.016em, and Geist is gone', () => {
  assert.match(html, /font-family:"Flisk Sans",system-ui,sans-serif/);
  assert.match(html, /h1\{[^}]*font-weight:450;letter-spacing:-\.016em\}/);
  assert.doesNotMatch(html, /geist/i);
  assert.equal(existsSync(new URL('../fonts', import.meta.url)), false);
  assert.doesNotMatch(html, /Content-Security-Policy/i);
});

test('the README privacy section says GitHub receives the IP address', () => {
  assert.match(readFileSync(new URL('../README.md', import.meta.url), 'utf8'), /## Privacy[\s\S]*raw\.githubusercontent\.com[\s\S]*IP address/);
});
