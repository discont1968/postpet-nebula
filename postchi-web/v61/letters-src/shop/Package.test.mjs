import assert from 'node:assert/strict';
import {test} from 'node:test';
import {storefront} from './Catalog.js';
import {packageMarkup} from './Package.js';

test('every package pairs a distinct English print with its Japanese name and original model', () => {
  const titles = new Set();
  for (const item of storefront) {
    const html = packageMarkup(item);
    const title = html.match(/lang="en"[^>]*>([^<]+)</)?.[1];
    assert.match(title, /^[A-Z][a-z]+(?: [A-Z][a-z]+)*$/);
    assert.ok(html.includes('class="spoken-name">' + item.name + '</span>'));
    assert.ok(html.includes('class="package-model">' + item.model));
    assert.doesNotMatch(html, /使用中|未所持|所持中|[0-9] pt/);
    titles.add(title);
  }
  assert.equal(titles.size, storefront.length);
});

test('backing and SPECIAL follow the model, including in a mixed owned list', () => {
  for (const item of storefront) {
    const html = packageMarkup(item);
    assert.ok(html.includes('data-print-key="' + (item.pattern ? item.key : 'pearl') + '"'));
    assert.equal(html.includes('class="motifs"'), item.pattern);
    assert.equal(html.includes('>SPECIAL<'), item.pattern);
  }
});
