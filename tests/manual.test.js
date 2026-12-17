import test from 'node:test';
import assert from 'node:assert';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';

const ROOT = resolve('.');
const DOCS_DIR = join(ROOT, 'docs');
const SITE_DIR = join(ROOT, 'site');

function read(name) {
  return readFileSync(name, 'utf8');
}

function wordCount(text) {
  return text
    .split(/\s+/)
    .filter((t) => /[A-Za-z0-9]/.test(t))
    .length;
}

const FORBIDDEN_TOKENS = ['TODO', 'FIXME', 'STUB', 'placeholder', 'lorem ipsum'];

function hasForbidden(text) {
  const lower = text.toLowerCase();
  return FORBIDDEN_TOKENS.some((t) => lower.includes(t.toLowerCase()));
}

test('LICENSE contains exact copyright line', () => {
  const license = read(join(ROOT, 'LICENSE'));
  assert.ok(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'exact copyright line missing');
});

test('README credits Asdale Dynamics, LLC', () => {
  const readme = read(join(ROOT, 'README.md'));
  assert.ok(readme.includes('Asdale Dynamics, LLC'), 'README missing credit');
});

test('README has Usage section with copy-paste commands', () => {
  const readme = read(join(ROOT, 'README.md'));
  assert.ok(/^## Usage/m.test(readme), 'README missing Usage section');
  assert.ok(readme.includes('```'), 'README missing copy-paste code blocks');
});

test('docs contains at least 3 markdown guides', () => {
  const md = readdirSync(DOCS_DIR).filter((f) => f.endsWith('.md'));
  assert.ok(md.length >= 3, `expected >= 3 docs, found ${md.length}`);
});

test('docs contain 3000+ words total', () => {
  const files = readdirSync(DOCS_DIR).filter((f) => f.endsWith('.md'));
  let total = 0;
  for (const f of files) total += wordCount(read(join(DOCS_DIR, f)));
  assert.ok(total >= 3000, `docs word count ${total} is below 3000`);
});

test('site contains HTML pages for each guide', () => {
  for (const page of ['index.html', 'install.html', 'models.html', 'chat.html', 'checklist.html']) {
    assert.ok(existsSync(join(SITE_DIR, page)), `missing site/${page}`);
  }
  assert.ok(existsSync(join(SITE_DIR, 'assets', 'style.css')), 'missing site/assets/style.css');
});

test('all internal HTML links resolve to existing files', () => {
  const pages = readdirSync(SITE_DIR).filter((f) => f.endsWith('.html'));
  let checked = 0;
  for (const page of pages) {
    const file = join(SITE_DIR, page);
    const base = dirname(file);
    const html = read(file);
    const hrefs = [...html.matchAll(/href="([^"]+)"/gi)].map((m) => m[1]);
    for (const href of hrefs) {
      if (/^[a-zA-Z]+:\/\//.test(href)) continue;
      if (href.startsWith('#')) continue;
      const target = resolve(base, href);
      assert.ok(existsSync(target), `broken link in ${page}: ${href} -> ${target}`);
      checked++;
    }
  }
  assert.ok(checked > 0, 'no internal links checked');
});

test('no unfinished or template content in docs', () => {
  for (const f of readdirSync(DOCS_DIR).filter((f) => f.endsWith('.md'))) {
    assert.ok(!hasForbidden(read(join(DOCS_DIR, f))), `unfinished content in docs/${f}`);
  }
});

test('no unfinished or template content in site HTML', () => {
  for (const f of readdirSync(SITE_DIR).filter((f) => f.endsWith('.html'))) {
    assert.ok(!hasForbidden(read(join(SITE_DIR, f))), `unfinished content in site/${f}`);
  }
  assert.ok(!hasForbidden(read(join(SITE_DIR, 'assets', 'style.css'))), 'unfinished content in style.css');
});

test('no unfinished or template content in README and LICENSE', () => {
  for (const f of ['README.md', 'LICENSE']) {
    assert.ok(!hasForbidden(read(join(ROOT, f))), `unfinished content in ${f}`);
  }
});
