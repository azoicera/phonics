import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import { blends } from './blends.js';
import { getWordCard } from './picture-words.js';
import { languages, voices } from './locale.js';

for (const [group, words] of Object.entries(blends)) {
  assert.equal(new Set(words).size, words.length, group);
  for (const word of words) {
    if (group.startsWith('end-')) assert.ok(word.endsWith(group.slice(4)), word);
    else if (group !== 'both') assert.ok(word.startsWith(group), word);
    for (const language of Object.keys(languages)) {
      const card = getWordCard(word, language);
      assert.ok(card?.definition && statSync(new URL(card.image, import.meta.url)).size, word);
    }
    for (const { folder } of Object.values(voices)) {
      assert.ok(statSync(new URL('./audio/' + folder + word + '.mp3', import.meta.url)).size, word);
    }
  }
}

const nodes = new Map();
function node(key) {
  if (!nodes.has(key)) nodes.set(key, {
    hidden: true, innerHTML: '', querySelector: node, focus() {}, setAttribute() {},
    addEventListener(type, listener) { this[type] = listener; },
  });
  return nodes.get(key);
}
globalThis.document = { querySelector: node, documentElement: {}, addEventListener() {} };
globalThis.window = { addEventListener() {} };
globalThis.Audio = class { pause() {} play() { return Promise.resolve(); } };
globalThis.localStorage = {
  getItem(key) { return key === 'cvc-preferences' ? '{"combinationMode":"merged"}' : null; },
  setItem() {},
};
await import('./app.js');

const app = node('#app');
function click(dataset) {
  app.click({ target: { closest: () => ({ dataset }) } });
}
for (const [group, length] of [...Object.entries(blends).map(([key, words]) => [key, words.length]), ['mixed', 15]]) {
  click({ action: 'blends' });
  click({ action: 'team-group', group });
  assert.ok(app.innerHTML.includes('1 / ' + length), group);
  assert.doesNotMatch(app.innerHTML, /class="tile [^"]*combination/);
}
click({ action: 'r-controlled' });
click({ action: 'team-group', group: 'ar' });
assert.match(app.innerHTML, /class="tile [^"]*combination/);
console.log('Blend groups, picture cards, voice assets and merged-mode behavior verified.');
