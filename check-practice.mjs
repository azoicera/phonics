import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import { blends } from './blends.js';
import { getWordCard } from './picture-words.js';
import { languages, voices } from './locale.js';
import { words as cvc } from './words.js';
import { vowelTeams, vowelSoundGroups } from './vowel-teams.js';
import { rControlled } from './r-controlled.js';
import { consonantCombinations } from './consonant-combinations.js';
import { silentE } from './silent-e.js';
import { advancedConsonants } from './advanced-consonants.js';
import { moreVowels, moreVowelSpellings } from './vowels-more.js';
import { quietLetters } from './quiet-letters.js';
import { syllables, syllableDetails } from './syllables.js';
import { wordParts, wordPartDetails } from './word-parts.js';
import { reviewWords, passages, sentenceWords, checkDictation } from './reading.js';

const banks = {
  spelling: cvc, teams: vowelTeams, 'r-controlled': rControlled,
  consonants: consonantCombinations, blends, 'silent-e': silentE,
  'advanced-consonants': advancedConsonants, 'vowels-more': moreVowels,
  'quiet-letters': quietLetters, syllables, 'word-parts': wordParts, review: reviewWords,
};

const shortGroups = {
  blends: { 'end-lp': 6 },
  'silent-e': { e_e: 5 },
  'vowels-more': { 'ea-ay': 3, 'ou-oo': 6, 'ear-bear': 5, 'ear-learn': 5, oar: 5 },
  'quiet-letters': { 'gh-f': 5 },
};

for (const [practice, bank] of Object.entries(banks)) {
  for (const [group, entries] of Object.entries(bank)) {
    const count = new Set(entries).size;
    assert.equal(count, entries.length, practice + '/' + group);
    const exception = shortGroups[practice]?.[group];
    if (exception) assert.equal(count, exception, practice + '/' + group);
    else assert.ok(count >= 8, practice + '/' + group);
  }
}
for (const [group, words] of Object.entries(vowelSoundGroups)) {
  assert.equal(new Set(words).size, 8, group);
  assert.ok(words.every(word => vowelTeams[group.split('-')[0]].includes(word)), group);
}
assert.ok(moreVowels['ear-near'].includes('tear'));
assert.ok(moreVowels['ear-bear'].includes('tear-rip'));
assert.equal(moreVowelSpellings['tear-rip'], 'tear');
assert.notEqual(getWordCard('tear', 'en').definition, getWordCard('tear-rip', 'en').definition);

function checkAudio(name) {
  for (const { folder } of Object.values(voices)) {
    assert.ok(statSync(new URL('./audio/' + folder + name + '.mp3', import.meta.url)).size, name);
  }
}
const allWords = new Set(Object.values(banks).flatMap(bank => Object.values(bank).flat()));
for (const { id, sentences, options, answer, review, dictation } of passages) {
  assert.ok(options.includes(answer));
  assert.ok(reviewWords[review]);
  assert.ok(sentences[dictation]);
  const readingWords = new Set(sentenceWords(sentences.join(' ')).concat(options));
  assert.ok(readingWords.size >= 8, id);
  readingWords.forEach(word => allWords.add(word));
  checkAudio('reading-' + id + '-story');
  checkAudio('reading-' + id + '-sentence');
}
for (const word of allWords) {
  for (const language of Object.keys(languages)) {
    const card = getWordCard(word, language);
    assert.ok(card?.definition && statSync(new URL(card.image, import.meta.url)).size, word);
    assert.ok(card.x >= 0 && card.x <= 100 && card.y >= 0 && card.y <= 100, word);
  }
  checkAudio(word);
}

for (const [group, words] of Object.entries(blends)) {
  assert.equal(new Set(words).size, words.length, group);
  for (const word of words) {
    if (group.startsWith('end-')) assert.ok(word.endsWith(group.slice(4)), word);
    else if (group !== 'both') assert.ok(word.startsWith(group), word);
  }
}
for (const [word, { parts, stress }] of Object.entries(syllableDetails)) {
  assert.equal(parts.join(''), word);
  assert.ok(stress >= 1 && stress <= parts.length);
}
for (const word of Object.values(wordParts).flat()) assert.ok(wordPartDetails[word]);
assert.equal(checkDictation('The dogs ran.', 'the dogs ran!'), 'dictationCorrect');
assert.equal(checkDictation('The dogs ran.', 'dogs ran'), 'dictationMissing');
assert.equal(checkDictation('The dogs ran.', 'the dogs dogs ran'), 'dictationExtra');
assert.equal(checkDictation('The dogs ran.', 'the ran dogs'), 'dictationOrder');
assert.equal(checkDictation('The dogs ran.', 'the dog ran'), 'dictationSpelling');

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
let lastAudio;
globalThis.Audio = class {
  pause() {}
  play() { lastAudio = this.src; return Promise.resolve(); }
};
globalThis.localStorage = {
  getItem(key) { return key === 'cvc-preferences' ? '{"combinationMode":"merged"}' : null; },
  setItem() {},
};
await import('./app.js');

const app = node('#app');
function click(dataset) {
  app.click({ target: { closest: () => ({ dataset }) } });
}
for (const [practice, bank] of Object.entries(banks)) {
  if (practice === 'spelling') {
    click({ action: practice });
    assert.match(app.innerHTML, /1 \/ 15/);
    continue;
  }
  for (const [group, length] of [...Object.entries(bank).map(([key, list]) => [key, list.length]), ['mixed', 15]]) {
    click({ action: practice });
    click({ action: 'team-group', group });
    assert.ok(app.innerHTML.includes('1 / ' + length), practice + '/' + group);
    if (practice === 'blends') assert.doesNotMatch(app.innerHTML, /class="tile [^"]*combination/);
  }
}
click({ action: 'r-controlled' });
click({ action: 'team-group', group: 'ar' });
assert.match(app.innerHTML, /class="tile [^"]*combination/);
click({ action: 'advanced-consonants' });
click({ action: 'team-group', group: 'tch' });
assert.match(app.innerHTML, /class="tile [^"]*combination[^>]*>tch</);
click({ action: 'silent-e' });
click({ action: 'team-group', group: 'i_e' });
assert.equal((app.innerHTML.match(/class="slot [^"]*silent-e-pair/g) || []).length, 2);
click({ action: 'toggle-reading' });
assert.match(app.innerHTML, /read-word/);
click({ action: 'toggle-reading' });
assert.doesNotMatch(app.innerHTML, /read-word/);

for (const [group, key] of [['ear-near', 'tear'], ['ear-bear', 'tear-rip']]) {
  click({ action: 'vowels-more' });
  click({ action: 'team-group', group });
  let verified = false;
  for (const _ of moreVowels[group]) {
    const tiles = [...app.innerHTML.matchAll(/data-tile="(\d+)">([A-Za-z]+)</g)]
      .sort((a, b) => Number(a[1]) - Number(b[1]));
    const word = tiles.map(tile => tile[2]).join('');
    tiles.forEach((tile, index) => {
      click({ tile: tile[1] });
      click({ slot: String(index) });
    });
    click({ action: 'submit' });
    if (word === 'tear') {
      assert.match(app.innerHTML, /<h2 lang="en">tear<\/h2>/);
      assert.ok(app.innerHTML.includes(getWordCard(key, 'en').definition));
      click({ action: 'play' });
      assert.equal(lastAudio, './audio/' + key + '.mp3');
      verified = true;
      break;
    }
    click({ action: 'next' });
  }
  assert.ok(verified, group);
}

click({ action: 'reading-lab' });
for (const [index, passage] of passages.entries()) {
  click({ action: 'reading-passage', index: String(index) });
  click({ action: 'reading-word', word: passage.answer });
  assert.match(app.innerHTML, /word-art/);
  click({ action: 'reading-answer', word: passage.answer });
  assert.match(app.innerHTML, /You understood the story/);
  click({ action: 'reading-step' });
  assert.doesNotMatch(app.innerHTML, /reading-token/);
  const submit = () => app.submit({ target: { matches: () => true }, preventDefault() {} });
  node('#dictation').value = 'the';
  submit();
  assert.match(app.innerHTML, /A word may be missing/);
  node('#dictation').value = passage.sentences[passage.dictation];
  submit();
  assert.match(app.innerHTML, /You wrote all the words in order/);
  click({ action: 'reading-step' });
}
click({ action: 'reading-step' });
node('#dictation').value = 'the';
app.submit({ target: { matches: () => true }, preventDefault() {} });
click({ action: 'reading-review' });
assert.match(app.innerHTML, /Phonics review/);
const distinctSpellings = new Set([...allWords].map(word => moreVowelSpellings[word] || word));
console.log(distinctSpellings.size + ' distinct spellings, ' + Object.keys(banks).length + ' practice banks, and ' +
  passages.length + ' reading and dictation flows verified.');
