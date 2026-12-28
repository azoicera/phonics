import { words } from './words.js';
import { listen, recognizedWord, speechSupported } from './speech.js';
import { languages, voices, translate } from './locale.js';
import { getWordCard } from './picture-words.js';
import { vowelTeams, vowelSoundGroups } from './vowel-teams.js';
import { rControlled } from './r-controlled.js';
import { consonantCombinations } from './consonant-combinations.js';
import { blends } from './blends.js';
import { silentE, silentEExamples } from './silent-e.js';
import { advancedConsonants } from './advanced-consonants.js';
import { moreVowels, moreVowelTargets, moreVowelSpellings } from './vowels-more.js';
import { quietLetters, quietLetterHints } from './quiet-letters.js';
import { syllables, syllableDetails } from './syllables.js';
import { wordParts, wordPartDetails } from './word-parts.js';
import { reviewWords, passages, sentenceWords, checkDictation } from './reading.js';
import { downloadOffline, offlinePackage } from './offline.js';

const app = document.querySelector('#app');
const settingsPanel = document.querySelector('#settings');
const settingsButton = document.querySelector('#settings-button');
const vowels = Object.keys(words);
const audio = new Audio();
const wordsPerVowel = 3;
const spellingLimit = vowels.length * wordsPerVowel;
const iceLimit = 3;
const iceEnabled = false;
const opener = ['bed', 'cat', 'pet'];
const groupedPractices = {
  review: { bank: reviewWords, title: 'reviewMode', choose: 'chooseReview', mixed: 'mixedReview', offset: 'mixed-review-group', splitOnly: true, readFirst: true },
  'word-parts': { bank: wordParts, title: 'wordPartMode', choose: 'chooseWordParts', mixed: 'mixedWordParts', offset: 'mixed-word-parts', splitOnly: true, readFirst: true, forms: wordPartDetails },
  syllables: { bank: syllables, title: 'syllableMode', choose: 'chooseSyllables', mixed: 'mixedSyllables', offset: 'mixed-syllables', splitOnly: true, readFirst: true, parts: syllableDetails },
  'quiet-letters': { bank: quietLetters, title: 'quietLetters', choose: 'chooseQuietLetters', mixed: 'mixedQuietLetters', offset: 'mixed-quiet-letters', splitOnly: true, readFirst: true, hints: quietLetterHints },
  'vowels-more': { bank: moreVowels, title: 'moreVowels', choose: 'chooseMoreVowels', mixed: 'mixedMoreVowels', offset: 'mixed-more-vowels', targets: moreVowelTargets },
  'advanced-consonants': { bank: advancedConsonants, title: 'advancedConsonants', choose: 'chooseAdvancedConsonants', mixed: 'mixedAdvancedConsonants', offset: 'mixed-advanced-consonants', patterns: ['tch', 'dge', 'ff', 'll', 'ss', 'zz'] },
  'silent-e': { bank: silentE, title: 'silentEMode', choose: 'chooseSilentE', mixed: 'mixedSilentE', offset: 'mixed-silent-e-group', splitOnly: true, readFirst: true, mixedGroups: Object.keys(silentE).filter(key => key !== 'exceptions' && key !== 'e_e') },
  blends: { bank: blends, title: 'blendMode', choose: 'chooseBlends', mixed: 'mixedBlends', offset: 'mixed-blend-group', splitOnly: true },
  teams: { bank: vowelTeams, sounds: vowelSoundGroups, title: 'vowelMode', choose: 'chooseVowels', mixed: 'mixedVowels', offset: 'mixed-team-group' },
  'r-controlled': { bank: rControlled, title: 'rMode', choose: 'chooseR', mixed: 'mixedR', offset: 'mixed-r-group' },
  consonants: { bank: consonantCombinations, title: 'consonantMode', choose: 'chooseConsonants', mixed: 'mixedConsonants', offset: 'mixed-consonant-group' },
};
const extensionModes = [
  ['advanced-consonants', ['qu', 'tch', 'dge'], 'advancedConsonantDescription'],
  ['vowels-more', ['au', 'ey', 'ear'], 'moreVowelsDescription'],
  ['quiet-letters', ['kn', 'wr', 'mb'], 'quietLettersDescription'],
  ['syllables', ['sun', 'set'], 'syllableDescription'],
  ['word-parts', ['play', 'ed'], 'wordPartDescription'],
  ['review', ['cat', 'rain'], 'reviewDescription'],
];
const passageWords = passage => [...sentenceWords(passage.sentences.join(' ')), ...passage.options];
const distinctWords = list => new Set(list.map(word => (moreVowelSpellings[word] || word).toLowerCase()));
const practiceStages = [
  ['spelling', 'cvcMode', Object.values(words).flat()],
  ...['consonants', 'blends', 'silent-e', 'teams', 'r-controlled', 'advanced-consonants',
    'vowels-more', 'quiet-letters', 'syllables', 'word-parts', 'review'].map(id => [
    id, groupedPractices[id].title, Object.values(groupedPractices[id].bank).flat(),
  ]),
  ['reading-lab', 'readingMode', passages.flatMap(passageWords)],
].map(([id, title, list]) => ({ id, title, list, words: distinctWords(list) }));
const libraryWords = new Set(practiceStages.flatMap(stage => [...stage.words]));
const practicedWords = new Set();
function loadPracticeProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem('cvc-practiced-words'));
    if (Array.isArray(saved)) saved.forEach(word => {
      if (libraryWords.has(word)) practicedWords.add(word);
    });
  } catch {
    // Progress can still be tracked in memory.
  }
}
loadPracticeProgress();

function recordPractice(list) {
  loadPracticeProgress();
  const previous = practicedWords.size;
  for (const word of distinctWords(list)) if (libraryWords.has(word)) practicedWords.add(word);
  if (practicedWords.size === previous) return;
  try {
    localStorage.setItem('cvc-practiced-words', JSON.stringify([...practicedWords]));
  } catch {
    // Keep progress for the current page if storage is unavailable.
  }
}
let game;
let choosingPractice;
let playback = 0;
let speech;
let suppressClick = false;
let cancelDrag;
let preferences = { language: 'en', voice: 'us-female', combinationMode: 'split', spellingAid: 'tiles' };
try {
  const saved = JSON.parse(localStorage.getItem('cvc-preferences'));
  if (Object.hasOwn(languages, saved?.language)) preferences.language = saved.language;
  if (Object.hasOwn(voices, saved?.voice)) preferences.voice = saved.voice;
  if (saved?.combinationMode === 'merged') preferences.combinationMode = saved.combinationMode;
  if (saved?.spellingAid === 'blank') preferences.spellingAid = 'blank';
} catch {
  // Defaults are usable even when storage is unavailable.
}

const t = (key, values) => translate(preferences.language, key, values);
let offlineDownload = null;
let offlineStatus = null;

function renderOfflineStatus() {
  if (settingsPanel.hidden) return;
  const button = settingsPanel.querySelector('[data-settings="download-offline"]');
  const status = settingsPanel.querySelector('#offline-status');
  if (!button || !status) return;
  const supported = 'serviceWorker' in navigator && 'caches' in globalThis;
  button.disabled = !supported || Boolean(offlineDownload);
  const state = !supported ? { key: 'offlineUnavailable' } : offlineDownload || offlineStatus;
  status.textContent = state ? t(state.key, state.values) : '';
}

async function refreshOfflineStatus() {
  if (!('serviceWorker' in navigator && 'caches' in globalThis) || offlineDownload) return;
  const voice = preferences.voice;
  try {
    const saved = await offlinePackage();
    if (voice !== preferences.voice || offlineDownload) return;
    offlineStatus = saved ? { key: saved.voice === voice ? 'offlineReady' : 'offlineOtherVoice',
      values: { voice: t(voices[saved.voice].label) } } : null;
    renderOfflineStatus();
  } catch {
    // Offline storage may not be available in the current browser session.
  }
}

async function downloadPractice() {
  if (offlineDownload) return;
  const voice = preferences.voice;
  offlineDownload = { key: 'offlinePreparing' };
  renderOfflineStatus();
  try {
    await downloadOffline(voice, voices[voice].folder, (done, total) => {
      offlineDownload = { key: 'offlineDownloading', values: { done, total } };
      renderOfflineStatus();
    });
    offlineStatus = { key: voice === preferences.voice ? 'offlineReady' : 'offlineOtherVoice',
      values: { voice: t(voices[voice].label) } };
  } catch {
    offlineStatus = { key: 'offlineFailed' };
  } finally {
    offlineDownload = null;
    renderOfflineStatus();
  }
}

function updateHeader() {
  document.documentElement.lang = preferences.language;
  document.title = t('brand');
  document.querySelector('#brand-name').textContent = t('brand');
  document.querySelector('#app-label').textContent = t('cvc');
  document.querySelector('#home').setAttribute('aria-label', t('backHome'));
  settingsButton.textContent = t('settings');
}

function renderSettings() {
  function options(name, title, items) {
    return '<fieldset><legend>' + t(title) + '</legend>' +
      Object.entries(items).map(([value, label]) =>
        '<label><input type="radio" name="' + name + '" value="' + value + '"' +
        (value === preferences[name] ? ' checked' : '') + '><span>' + label + '</span></label>').join('') +
      '</fieldset>';
  }
  const voiceLabels = Object.fromEntries(Object.entries(voices).map(([key, voice]) => [key, t(voice.label)]));
  settingsPanel.innerHTML = '<div class="stage settings-page"><h1>' + t('settings') + '</h1>' +
    options('language', 'displayLanguage', languages) +
    options('voice', 'voice', voiceLabels) +
    options('combinationMode', 'combinationMode', { split: t('combinationSplit'), merged: t('combinationMerged') }) +
    options('spellingAid', 'spellingAid', { tiles: t('spellingTiles'), blank: t('spellingBlank') }) +
    '<button class="plain" data-settings="preview">' + t('preview') + '</button>' +
    '<p id="preview-status" class="feedback" role="status"></p>' +
    '<button type="button" class="plain" data-settings="download-offline">' + t('downloadOffline') + '</button>' +
    '<p id="offline-status" class="feedback" role="status"></p>' +
    '<button class="primary" data-settings="done">' + t('settingsDone') + '</button></div>';
  renderOfflineStatus();
  refreshOfflineStatus();
}

function openSettings() {
  cancelDrag?.();
  stopAudio();
  if (game?.mode === 'ice' && (speech || game.demo)) pause();
  app.hidden = true;
  settingsPanel.hidden = false;
  renderSettings();
  settingsPanel.querySelector('[name="language"]:checked').focus();
}

function closeSettings() {
  stopAudio();
  settingsPanel.hidden = true;
  app.hidden = false;
  if (choosingPractice) renderGroupChoices(choosingPractice);
  else if (!game) home();
  else if (game.mode === 'practice-map') renderPracticeMap();
  else if (game.mode === 'reading-lab') renderReading();
  else if (game.index === practiceLimit()) renderComplete();
  else if (game.mode === 'spelling') renderSpelling();
  else renderIce();
  settingsButton.focus();
}

const icons = {
  speaker: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9v6h4l5 4V5L7 9H3Z"/><path d="M16 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/></svg>',
  mic: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0m-7 7v3m-3 0h6"/></svg>',
};

let offsets = {};
try {
  offsets = JSON.parse(localStorage.getItem('cvc-word-offsets')) || {};
} catch {
  // Practice still runs with an in-memory rotation.
}

function takeWord(vowel, bank = words) {
  const list = bank[vowel];
  const index = offsets[vowel] || 0;
  offsets[vowel] = (index + 1) % list.length;
  saveOffsets();
  return list[index];
}

function saveOffsets() {
  try {
    localStorage.setItem('cvc-word-offsets', JSON.stringify(offsets));
  } catch {
    // Storage may be disabled.
  }
}

function stopAudio() {
  playback += 1;
  audio.onended = audio.onerror = null;
  audio.pause();
}

function play(word, failed, done = () => {}) {
  stopAudio();
  const id = playback;
  const finish = error => {
    if (id !== playback) return;
    playback += 1;
    audio.onended = audio.onerror = null;
    if (error) failed();
    done();
  };
  audio.onended = () => finish(false);
  audio.onerror = () => finish(true);
  audio.src = './audio/' + voices[preferences.voice].folder + word + '.mp3';
  audio.play().catch(() => finish(true));
}

function stopListening() {
  speech?.stop();
  speech = undefined;
}

function home() {
  cancelDrag?.();
  stopAudio();
  stopListening();
  game = undefined;
  choosingPractice = undefined;
  settingsPanel.hidden = true;
  app.hidden = false;
  app.innerHTML = '<section class="welcome"><h1>' + t('heading') + '</h1><p>' + t('intro') + '</p>' +
    '<button class="primary" data-action="practice-map">' + t('practiceMap') + ' →</button></section>' +
    '<div class="modes"><button class="mode peach" data-action="spelling"><div class="art alphabet" aria-hidden="true"><b>s</b><b>i</b><b>t</b></div><div class="card-copy"><h2>' + t('cvcMode') + '</h2><p>' + t('modeDescription') + '</p><span class="card-arrow" aria-hidden="true">→</span></div></button>' +
    '<button class="mode blue" data-action="teams"><div class="art alphabet team-art" aria-hidden="true"><b>ai</b><b>oa</b><b>ee</b></div><div class="card-copy"><h2>' + t('vowelMode') + '</h2><p>' + t('vowelDescription') + '</p><span class="card-arrow" aria-hidden="true">→</span></div></button>' +
    '<button class="mode blue" data-action="r-controlled"><div class="art alphabet team-art r-art" aria-hidden="true"><b>ar</b><b>or</b><b>er</b></div><div class="card-copy"><h2>' + t('rMode') + '</h2><p>' + t('rDescription') + '</p><span class="card-arrow" aria-hidden="true">→</span></div></button>' +
    '<button class="mode blue" data-action="consonants"><div class="art alphabet team-art" aria-hidden="true"><b>ch</b><b>sh</b><b>th</b></div><div class="card-copy"><h2>' + t('consonantMode') + '</h2><p>' + t('consonantDescription') + '</p><span class="card-arrow" aria-hidden="true">→</span></div></button>' +
    '<button class="mode blue" data-action="blends"><div class="art alphabet team-art" aria-hidden="true"><b>bl</b><b>tr</b><b>st</b></div><div class="card-copy"><h2>' + t('blendMode') + '</h2><p>' + t('blendDescription') + '</p><span class="card-arrow" aria-hidden="true">→</span></div></button>' +
    '<button class="mode blue" data-action="silent-e"><div class="art alphabet team-art" aria-hidden="true"><b>a_e</b><b>i_e</b></div><div class="card-copy"><h2>' + t('silentEMode') + '</h2><p>' + t('silentEDescription') + '</p><span class="card-arrow" aria-hidden="true">→</span></div></button>' +
    extensionModes.map(([id, examples, description]) =>
      '<button class="mode blue" data-action="' + id + '"><div class="art alphabet team-art" aria-hidden="true">' +
      examples.map(example => '<b>' + example + '</b>').join('') + '</div><div class="card-copy"><h2>' +
      t(groupedPractices[id].title) + '</h2><p>' + t(description) +
      '</p><span class="card-arrow" aria-hidden="true">→</span></div></button>').join('') +
    '<button class="mode blue" data-action="reading-lab"><div class="art alphabet team-art" aria-hidden="true"><b>Read</b></div>' +
    '<div class="card-copy"><h2>' + t('readingMode') + '</h2><p>' + t('readingDescription') +
    '</p><span class="card-arrow" aria-hidden="true">→</span></div></button>' +
    (iceEnabled ? '<button class="mode blue" data-action="ice"><div class="art crystal" aria-hidden="true"><i></i><i></i><i></i><b>✦</b></div><div class="card-copy"><h2>读单词消冰块</h2><p>读出冰块上的词，融化冰块。</p><span class="card-arrow" aria-hidden="true">→</span></div></button>' : '') + '</div>';
}

function wordProgress(list) {
  const total = list.size;
  const done = [...list].filter(word => practicedWords.has(word)).length;
  return { done, total, percent: (100 * done / total).toFixed(1) };
}

function progressMeter(list) {
  const progress = wordProgress(list);
  return '<span>' + t('practiceProgress', progress) + '</span><progress aria-label="' +
    t('practiceProgress', progress) + '" value="' + progress.done + '" max="' + progress.total + '"></progress>';
}

function renderPracticeMap() {
  cancelDrag?.();
  stopAudio();
  stopListening();
  loadPracticeProgress();
  choosingPractice = undefined;
  game = { mode: 'practice-map' };
  const next = practiceStages.find(stage => wordProgress(stage.words).done < stage.words.size);
  app.innerHTML = '<nav><button class="back" data-action="home">← ' + t('home') + '</button></nav>' +
    '<section class="stage practice-map"><h1>' + t('practiceMap') + '</h1>' +
    '<div class="map-summary">' + progressMeter(libraryWords) + '</div><p>' + t('practiceProgressNote') + '</p>' +
    (next ? '<button class="primary" data-action="' + next.id + '">' +
      t('practiceContinue', { stage: t(next.title) }) + '</button>' : '') +
    '<ol>' + practiceStages.map(stage => {
      const complete = wordProgress(stage.words).done === stage.words.size;
      return '<li><div class="map-stage-row"><button class="team-choice map-stage" data-action="' + stage.id + '">' +
        '<b>' + t(stage.title) + '</b>' + progressMeter(stage.words) + '</button>' +
        '<button class="team-choice map-practice-all" data-action="practice-all" data-stage="' + stage.id + '"' +
        (complete ? ' disabled' : '') + '>' + t(complete ? 'practiceAllDone' : 'practiceAll') + '</button></div></li>';
    }).join('') + '</ol></section>';
}

function startPracticeAll(id) {
  const stage = practiceStages.find(item => item.id === id);
  if (!stage) return;
  loadPracticeProgress();
  const seen = new Set(practicedWords);
  const deck = stage.list.filter(key => {
    const word = (moreVowelSpellings[key] || key).toLowerCase();
    if (seen.has(word)) return false;
    seen.add(word);
    return true;
  });
  if (!deck.length) return renderPracticeMap();
  choosingPractice = undefined;
  game = { mode: 'spelling', practice: groupedPractices[id] ? id : 'cvc',
    teamGroup: 'mixed', allStage: stage, index: 0, points: 0, deck };
  spellingRound();
}

function renderGroupChoices(practice) {
  cancelDrag?.();
  stopAudio();
  game = undefined;
  choosingPractice = practice;
  const { bank, sounds, choose, mixed } = groupedPractices[practice];
  const groupButton = (name, list, label = name) =>
    '<button class="team-choice" data-action="team-group" data-group="' + name + '"><b lang="en">' + label +
    '</b><span>' + t('practiceProgress', wordProgress(distinctWords(list))) + '</span></button>';
  const blendGroups = practice === 'blends' ?
    '<h2>' + t('blendStarts') + '</h2><div class="team-groups">' + Object.entries(bank)
      .filter(([name]) => !name.startsWith('end-') && name !== 'both')
      .map(([name, list]) => groupButton(name, list)).join('') + '</div>' +
    '<h2>' + t('blendEnds') + '</h2><div class="team-groups">' + Object.entries(bank)
      .filter(([name]) => name.startsWith('end-'))
      .map(([name, list]) => groupButton(name, list, '-' + name.slice(4))).join('') + '</div>' +
    '<div class="team-groups">' + groupButton('both', bank.both, t('blendBoth')) + '</div>' : '';
  app.innerHTML = '<nav><button class="back" data-action="home">← ' + t('home') + '</button></nav>' +
    '<section class="stage team-picker"><h1>' + t(choose) + '</h1>' +
    (blendGroups || '<div class="team-groups">' + Object.entries(bank).map(([name, list]) => groupButton(name, list, name === 'th-voiceless' ? 'th · voiceless' : name === 'th-voiced' ? 'th · voiced' : name === 'exceptions' ? t('exceptionWords') : name)).join('') + '</div>') +
    (sounds ? '<h2>' + t('chooseSound') + '</h2><div class="team-groups">' +
    Object.entries(sounds).map(([name, list]) => groupButton(name, list, name.replace('-', ' · '))).join('') + '</div>' : '') +
    '<button class="primary" data-action="team-group" data-group="mixed">' + t(mixed) + ' · ' +
    t('wordCount', { count: spellingLimit }) + '</button></section>';
}

function practiceLimit() {
  return game.mode === 'spelling' ? game.deck.length : iceLimit;
}

function spellingTitle() {
  if (game.allStage) return t(game.allStage.title);
  const track = groupedPractices[game.practice];
  if (!track) return t('cvcMode');
  if (game.teamGroup === 'mixed') return t(track.mixed);
  if (game.teamGroup === 'both') return t('blendBoth');
  if (game.teamGroup === 'exceptions') return t('exceptionWords');
  const group = game.teamGroup.startsWith('end-') ? game.teamGroup.slice(3) : game.teamGroup.replace('-', ' · ');
  return t(track.title) + ' · ' + group;
}

function frame(title, limit, content) {
  const track = groupedPractices[game.practice];
  return '<nav><button class="back" data-action="' + (game.allStage ? 'practice-map' : track ? game.practice : 'home') + '">← ' +
    t(game.allStage ? 'practiceMap' : track?.choose || 'home') + '</button><div class="progress" aria-label="' +
    t('progress', { current: game.index + 1, total: limit }) + '"><span>' + (game.index + 1) + ' / ' + limit +
    '</span><progress max="' + limit + '" value="' + (game.index + 1) + '" aria-hidden="true"></progress>' +
    '</div></nav><section class="stage ' + game.mode + '"><h1>' + title + '</h1>' + content + '</section>';
}

function setFeedback(text) {
  game.feedback = text;
  const feedback = document.querySelector('#feedback');
  if (feedback) feedback.textContent = text;
}

function shuffled(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function groupedDeck(track, group) {
  if (group !== 'mixed') return shuffled(track.sounds?.[group] || track.bank[group]);
  const groups = track.mixedGroups || Object.keys(track.bank);
  const startGroup = offsets[track.offset] || 0;
  const deck = [];
  let index = startGroup;
  while (deck.length < spellingLimit) {
    const key = groups[index++ % groups.length];
    if (track.bank[key].every(word => deck.includes(word))) continue;
    let word;
    do {
      word = takeWord(key, track.bank);
    } while (deck.includes(word));
    deck.push(word);
  }
  offsets[track.offset] = index % groups.length;
  saveOffsets();
  return deck;
}

function start(mode, practice = 'cvc', teamGroup = 'mixed') {
  choosingPractice = undefined;
  if (mode === 'spelling') {
    const track = groupedPractices[practice];
    const deck = track ? groupedDeck(track, teamGroup) :
      Array.from({ length: wordsPerVowel }, () => vowels.map(group => takeWord(group))).flat();
    game = { mode, practice, teamGroup, index: 0, points: 0, deck };
    spellingRound();
  } else {
    game = { mode, index: 0, consent: false };
    iceRound();
  }
}

function spellingRound() {
  stopAudio();
  const wordKey = game.deck[game.index];
  const word = moreVowelSpellings[wordKey] || wordKey;
  const units = spellingUnits(word, wordKey);
  const tiles = units.map((letter, id) => ({letter, id}));
  let letters = shuffled(tiles);
  while (new Set(units).size > 1 && letters.map(tile => tile.letter).join('') === word) {
    letters = shuffled(tiles);
  }
  Object.assign(game, {word, wordKey, letters, slots: Array(units.length).fill(null), typedSpelling: '', selected: null, solved: false, audioFailed: false, feedback: 'instructions', reading: game.practice === 'syllables' || game.practice === 'word-parts'});
  game.answerHelp = '';
  renderSpelling();
}

function spellingUnits(word, wordKey) {
  if (preferences.combinationMode !== 'merged' || !game.practice || game.practice === 'cvc') return [...word];
  const track = groupedPractices[game.practice];
  if (track.splitOnly) return [...word];
  const group = track.targets && (game.teamGroup === 'mixed'
    ? Object.keys(track.bank).find(key => track.bank[key].includes(wordKey)) : game.teamGroup);
  const patterns = (group ? [track.targets[group] || group] : track.patterns || Object.keys(track.bank))
    .map(pattern => pattern.split('-')[0])
    .sort((a, b) => b.length - a.length);
  const units = [];
  for (let index = 0; index < word.length;) {
    const match = patterns.find(pattern => word.toLowerCase().startsWith(pattern, index));
    units.push(match ? word.slice(index, index + match.length) : word[index]);
    index += (match || word[index]).length;
  }
  return units;
}

function renderSpelling() {
  const {letters, slots, selected, solved, feedback, audioFailed} = game;
  if (solved) {
    renderPictureWord();
    return;
  }
  const readingEnabled = groupedPractices[game.practice]?.readFirst;
  if (game.reading) {
    const track = groupedPractices[game.practice];
    const [comparison, sentence] = (game.practice === 'silent-e' && silentEExamples[game.word]) || [];
    const pair = track.hints?.[game.word] || silentEPair();
    const details = track.parts?.[game.word];
    const word = details ? details.parts.map((part, index) => index + 1 === details.stress
      ? '<span class="silent-e-pair">' + part + '</span>' : part).join(' · ') :
      [...game.word].map((letter, index) =>
        pair.includes(index) ? '<span class="silent-e-pair">' + letter + '</span>' : letter).join('');
    app.innerHTML = frame(spellingTitle(), practiceLimit(),
      '<p>' + t('readPrompt') + '</p><h2 class="read-word" lang="en">' + word + '</h2>' +
      (track.hints ? '<p>' + t('quietLettersHint') + '</p>' : '') +
      (details ? '<p>' + t('syllableStress', { number: details.stress }) + '</p>' : '') +
      (details?.weak ? '<p>' + t('syllableWeak', { parts: details.weak }) + '</p>' : '') +
      (track.forms ? '<p lang="en" class="word-form">' + track.forms[game.word] + '</p>' : '') +
      (comparison ? '<p lang="en">' + comparison + '</p>' : '') +
      (sentence ? '<p lang="en">' + sentence + '</p>' : '') +
      '<button class="sound" data-action="play">' + icons.speaker + t(audioFailed ? 'retryAudio' : 'listen') + '</button>' +
      '<div class="feedback" role="status">' + (audioFailed ? t('audioFailed') : '') + '</div>' +
      '<button class="primary" data-action="toggle-reading">' + t('spellWord') + '</button>');
    return;
  }
  if (preferences.spellingAid === 'blank') {
    const length = game.word.length;
    const layout = length > 6 ? ' wide-word long-word' : length > 3 ? ' wide-word' : '';
    app.innerHTML = frame(spellingTitle(), practiceLimit(),
      '<button class="sound" data-action="play">' + icons.speaker + t(audioFailed ? 'retryAudio' : 'listen') + '</button>' +
      '<form class="blank-spelling" data-blank-spelling><div class="slots' + layout + '" aria-hidden="true">' +
      Array.from({ length }, (_, i) => '<span class="slot"><span data-typed-slot' +
        (game.typedSpelling[i] ? ' class="typed-letter"' : '') + '>' + (game.typedSpelling[i] || i + 1) + '</span></span>').join('') +
      '</div><label for="typed-spelling">' + t('typeSpelling') + '</label>' +
      '<input id="typed-spelling" lang="en" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" maxlength="' +
      length + '" value="' + game.typedSpelling + '">' +
      '<div class="feedback" id="feedback" role="status">' + (feedback === 'instructions' ? '' : t(feedback)) + '</div>' +
      '<button class="primary" type="submit"' + (game.typedSpelling.length === length ? '' : ' disabled') + '>' + t('submit') + '</button></form>' +
      spellingAnswerHelp() +
      (audioFailed ? '<button class="plain" data-action="skip">' + t('skip') + '</button>' : '') +
      (readingEnabled ? '<button class="plain" data-action="toggle-reading">' + t('readWord') + '</button>' : ''));
    return;
  }
  const filled = slots.every(Boolean);
  const pair = silentEPair();
  const layout = letters.length > 6 ? ' wide-word long-word' : letters.length > 3 ? ' wide-word' : '';
  app.innerHTML = frame(spellingTitle(), practiceLimit(),
    '<button class="sound" data-action="play">' + icons.speaker + t(audioFailed ? 'retryAudio' : 'listen') + '</button>' +
    '<div class="slots' + layout + '" aria-label="' + t('slots') + '">' + slots.map((tile, i) =>
      '<button class="slot ' + (tile ? 'occupied' : '') + (pair.includes(i) ? ' silent-e-pair' : '') + (tile && tile.letter.length > 1 ? ' combination' : '') + (tile && tile.id === selected ? ' selected' : '') + '" data-slot="' + i +
      '" aria-label="' + t(tile ? 'filledSlot' : 'emptySlot', { number: i + 1, letter: tile?.letter }) + '"' + (solved ? ' disabled' : '') + '>' +
      (tile?.letter || '<span aria-hidden="true">' + (i + 1) + '</span>') + '</button>').join('') + '</div>' +
    '<div class="tray' + layout + '" data-tray aria-label="' + t('tiles') + '">' + letters.map(tile =>
      slots.includes(tile) ? '<span class="tile-placeholder" aria-hidden="true"></span>' :
      '<button class="tile ' + (tile.letter.length > 1 ? ' combination' : '') + (tile.id === selected ? ' selected' : '') + '" aria-pressed="' + (tile.id === selected) +
      '" data-tile="' + tile.id + '">' + tile.letter + '</button>').join('') + '</div>' +
    '<div class="feedback" id="feedback" role="status">' + t(feedback) + '</div>' +
    '<button class="primary" data-action="submit"' + (filled ? '' : ' disabled') + '>' + t('submit') + '</button>' +
    spellingAnswerHelp() +
    (audioFailed ? '<button class="plain" data-action="skip">' + t('skip') + '</button>' : '') +
    (readingEnabled ? '<button class="plain" data-action="toggle-reading">' + t('readWord') + '</button>' : ''));
}

function spellingAnswerHelp() {
  return '<button type="button" class="plain" data-action="show-spelling-answer"' +
    (game.answerHelp === 'available' ? '' : ' hidden') + '>' + t('showSpellingAnswer') + '</button>' +
    '<div id="spelling-answer" role="status">' +
    (game.answerHelp === 'shown' ? t('spellingAnswer', { word: game.word }) : '') + '</div>';
}

function silentEPair() {
  if (game.practice !== 'silent-e' || silentE.exceptions.includes(game.word)) return [];
  const end = game.word.length - 1;
  return [end - 2, end];
}

function wordFigure(word, wordKey = word) {
  const card = getWordCard(wordKey, preferences.language);
  const illustration = card ? '<div class="word-art" aria-hidden="true" style="background-image:url(' + card.image +
    ');background-position:' + card.x + '% ' + card.y + '%' +
    (card.backgroundSize ? ';background-size:' + card.backgroundSize : '') +
    (card.singleRow ? ';background-size:500% 100%;aspect-ratio:3/5;width:min(40vw, 156px)' : '') + '"></div>' : '';
  const definition = card ? '<p>' + card.definition + '</p>' : '';

  return '<figure class="picture-card">' + illustration +
    '<figcaption><h2 lang="en">' + word + '</h2>' + definition + '</figcaption></figure>';
}

function renderPictureWord() {
  app.innerHTML = frame(spellingTitle(), practiceLimit(),
    wordFigure(game.word, game.wordKey) +
    '<div class="feedback" id="feedback" role="status">' + t(game.feedback) + '</div>' +
    '<div class="stars" role="img" aria-label="' + t('stars') + '">★ ★ ★</div>' +
    '<div class="picture-actions"><button class="picture-listen" data-action="play">' + icons.speaker +
    t(game.audioFailed ? 'retryAudio' : 'listenAgain') + '</button>' +
    '<button class="primary" data-action="next">' + t('nextQuestion') + ' →</button></div>');
}

function startReading(index = 0) {
  cancelDrag?.();
  stopAudio();
  stopListening();
  choosingPractice = undefined;
  game = { mode: 'reading-lab', index, step: 'read', word: '', typed: '', answer: '', feedback: '' };
  renderReading();
}

function renderReading() {
  const passage = passages[game.index];
  const dictation = game.step === 'dictation';
  const feedback = game.feedback ? t(game.feedback) : '';
  const story = passage.sentences.join(' ').replace(/[A-Za-z]+/g, word =>
    '<button type="button" class="reading-token" data-action="reading-word" data-word="' + word.toLowerCase() + '">' + word + '</button>');
  app.innerHTML = '<nav><button class="back" data-action="home">← ' + t('home') + '</button></nav>' +
    '<section class="stage reading-stage"><h1>' + t('readingMode') + '</h1>' +
    '<div class="team-groups">' + passages.map((item, index) =>
      '<button class="team-choice" data-action="reading-passage" data-index="' + index + '" aria-current="' +
      (index === game.index ? 'true' : 'false') + '"><span>' + t(item.level) +
      '</span><b lang="en">' + item.title + '</b></button>').join('') + '</div>' +
    (dictation
      ? '<h2>' + t('dictationMode') + '</h2>' +
        '<button class="sound" data-action="reading-audio">' + icons.speaker + t('listen') + '</button>' +
        '<form data-dictation><label for="dictation">' + t('dictationPrompt') + '</label>' +
        '<input id="dictation" name="sentence" autocomplete="off" autocapitalize="off" spellcheck="false" required>' +
        '<button class="primary">' + t('submit') + '</button></form>' +
        '<button class="plain" data-action="reading-step">' + t('backToStory') + '</button>'
      : '<p>' + t('readingInstructions') + '</p><p class="reading-story" lang="en">' + story + '</p>' +
        '<button class="sound" data-action="reading-audio">' + icons.speaker + t('listen') + '</button>' +
        (game.word ? wordFigure(game.word) +
          '<button class="picture-listen" data-action="reading-word-audio">' + icons.speaker + t('listenAgain') + '</button>' : '') +
        '<h2 lang="en">' + passage.question + '</h2><div class="team-groups">' + passage.options.map(word =>
          '<button class="team-choice" data-action="reading-answer" data-word="' + word + '" aria-pressed="' +
          (game.answer === word) + '"><b lang="en">' + word + '</b></button>').join('') + '</div>' +
        '<button class="primary" data-action="reading-step">' + t('dictationMode') + '</button>') +
    '<p class="feedback" role="status">' + feedback + '</p>' +
    (dictation && game.feedback && game.feedback !== 'dictationCorrect' && game.feedback !== 'audioFailed'
      ? '<button class="plain" data-action="reading-review">' + t('targetedReview') + '</button>' : '') + '</section>';
  if (dictation) app.querySelector('#dictation').value = game.typed;
}

function readingAction({ action, index, word }) {
  const passage = passages[game.index];
  switch (action) {
    case 'reading-passage': startReading(Number(index)); return;
    case 'reading-step':
      stopAudio();
      game.step = game.step === 'read' ? 'dictation' : 'read';
      game.feedback = '';
      renderReading();
      if (game.step === 'dictation') app.querySelector('#dictation').focus();
      return;
    case 'reading-word': game.word = word; renderReading(); return;
    case 'reading-answer':
      game.answer = word;
      game.feedback = word === passage.answer ? 'readingCorrect' : 'readingRetry';
      if (word === passage.answer) recordPractice(passageWords(passage));
      renderReading();
      return;
    case 'reading-review': start('spelling', 'review', passage.review); return;
    case 'reading-audio':
    case 'reading-word-audio': {
      const clip = action === 'reading-word-audio' ? game.word :
        'reading-' + passage.id + '-' + (game.step === 'dictation' ? 'sentence' : 'story');
      const input = app.querySelector('#dictation');
      play(clip, () => {
        if (input) game.typed = input.value;
        game.feedback = 'audioFailed';
        renderReading();
      });
      return;
    }
  }
}

function place(id, destination) {
  const tile = game.letters.find(item => item.id === id);
  if (!tile || game.solved) return;
  const from = game.slots.indexOf(tile);
  if (from >= 0 && from !== destination) game.slots[from] = destination === null ? null : game.slots[destination];
  if (destination !== null) game.slots[destination] = tile;
  game.selected = null;
  renderSpelling();
}

function playSpelling() {
  if (game.audioFailed) {
    game.audioFailed = false;
    game.feedback = game.solved ? 'correct' : 'instructions';
    renderSpelling();
  }
  play(game.wordKey, () => {
    game.audioFailed = true;
    game.feedback = 'audioFailed';
    renderSpelling();
  });
}

function submit() {
  const blank = preferences.spellingAid === 'blank';
  if (game.solved || game.reading || (blank ? game.typedSpelling.length !== game.word.length : !game.slots.every(Boolean))) return;
  const answer = blank ? game.typedSpelling.toLowerCase() : game.slots.map(tile => tile.letter).join('');
  if (answer !== (blank ? game.word.toLowerCase() : game.word)) {
    game.feedback = blank ? 'retryTypedSpelling' : 'retrySpelling';
    document.querySelector('#feedback').textContent = t(game.feedback);
    if (!game.answerHelp) {
      game.answerHelp = 'available';
      app.querySelector('[data-action="show-spelling-answer"]').hidden = false;
    }
    return;
  }
  ++game.points;
  recordPractice([game.word]);
  game.solved = true;
  game.selected = null;
  game.feedback = 'correct';
  renderSpelling();
  play('excellent', () => {});
}

function iceRound() {
  stopAudio();
  stopListening();
  const pattern = game.index === 1 ? ['i', 'o', 'u'] : ['a', 'e', 'u'];
  const deck = game.index === 0 ? opener : pattern.map(vowel => takeWord(vowel));
  Object.assign(game, {deck, cleared: new Set(), state: 'idle', feedback: '', demo: false});
  renderIce();
}

function renderIce() {
  const {cleared, deck, consent, state, feedback, demo} = game;
  const finished = cleared.size === 3;
  const working = state === 'starting' || state === 'listening' || state === 'processing';
  const buttonText = working ? '暂停监听' : consent ? '继续听' : '开始听';
  const blocks = deck.map(word => {
    const gone = cleared.has(word);
    return '<div class="ice-slot"><div class="ice-block' + (gone ? ' gone' : '') + '" aria-label="' +
      (gone ? word + ' 已消除' : word) + '"><span>' + word + '</span><b aria-hidden="true">✧</b></div></div>';
  }).join('');
  app.innerHTML = frame('读单词消冰块', iceLimit,
    '<p class="instruction">读出任意一个冰块上的单词。</p><div class="ice-board">' + blocks + '</div>' +
    '<p class="remaining">' + (finished ? '冰块全部消除！' : '还剩 ' + (deck.length - cleared.size) + ' 个冰块') + '</p>' +
    '<p id="feedback" class="feedback" role="status">' + (feedback || (working ? '正在听…' : '')) + '</p>' +
    (finished ? '<button class="primary cold" data-action="next">继续 →</button>' :
      '<button class="primary cold ' + (working ? 'working' : '') + '" data-action="' + (working ? 'pause' : 'listen') + '"' +
      (demo || !speechSupported ? ' disabled' : '') + '>' + icons.mic + buttonText + '</button>' +
      (!consent && speechSupported ? '<p class="privacy">请家长确认：麦克风交由浏览器语音服务处理，可能联网。</p>' : '') +
      (!speechSupported ? '<p class="privacy">此浏览器或地址无法启用麦克风。请使用支持语音识别的浏览器，并通过 localhost 或 HTTPS 打开。</p>' : '') +
      '<details class="demos"' + (game.showDemo ? ' open' : '') + '><summary>听示范</summary><div>' +
      deck.filter(word => !cleared.has(word)).map(word => '<button class="plain" data-action="demo" data-word="' + word + '"' +
        (demo ? ' disabled' : '') + '>' + word + '</button>').join('') + '</div></details>'));
}

function startListening() {
  if (!speechSupported || document.hidden || game.cleared.size === 3) return;
  stopListening();
  game.consent = true;
  game.state = 'starting';
  game.feedback = '正在开启麦克风…';
  renderIce();
  let hint = '';
  function changeState(state, message) {
    const previousState = game.state;
    game.state = state;
    if (previousState === 'paused' || previousState === 'idle') {
      game.feedback = message;
      renderIce();
    } else {
      setFeedback(message);
    }
  }
  speech = listen({
    vocabulary: () => game.deck.filter(word => !game.cleared.has(word)),
    status(state) {
      if (state === 'retry') {
        hint = '没听清，可以再读一次。';
        changeState('listening', hint);
      } else if (state === 'processing') {
        changeState('processing', '正在识别…');
      } else if (state === 'reconnecting') {
        changeState('starting', hint ? hint + ' 正在恢复监听…' : '正在恢复监听…');
      } else {
        changeState('listening', hint ? hint + ' 正在听…' : '正在听，请读一个单词。');
      }
    },
    heard(transcript) {
      const word = recognizedWord(transcript);
      if (!game.deck.includes(word)) {
        hint = word ? '系统听成了 ' + word + '，请再读一次。' : '再读一次，每次读一个冰块上的单词。';
        changeState('listening', hint);
        return;
      }
      if (game.cleared.has(word)) {
        hint = '系统听成了 ' + word + '。这个冰块已消除，请再读一次剩下的词。';
        changeState('listening', hint);
        return;
      }
      game.cleared.add(word);
      const slot = document.querySelectorAll('.ice-block')[game.deck.indexOf(word)];
      hint = '听到了 ' + word + '。继续读剩下的词。';
      if (game.cleared.size === 3) {
        stopListening();
        game.state = 'done';
        game.feedback = '全部读出来了！';
      } else {
        game.state = 'listening';
        game.feedback = hint;
      }
      if (slot) {
        slot.classList.add('cracking');
      }
      const round = game.cleared;
      setTimeout(() => {
        if (game?.cleared === round) renderIce();
      }, 180);
    },
    failed(message) {
      game.state = 'paused';
      game.feedback = message;
      renderIce();
    },
  });
  speech.start();
}

function pause() {
  stopListening();
  stopAudio();
  game.demo = false;
  game.state = 'paused';
  game.feedback = '监听已暂停。';
  renderIce();
}

function demo(word) {
  if (game.demo || !game.deck.includes(word) || game.cleared.has(word)) return;
  const resume = ['starting', 'listening', 'processing'].includes(game.state);
  stopListening();
  game.showDemo = true;
  game.demo = true;
  game.state = 'paused';
  game.feedback = '正在播放示范。';
  renderIce();
  play(word, () => setFeedback('示范音没播出来。'), () => {
    game.demo = false;
    if (resume) startListening();
    else renderIce();
  });
}

function renderComplete() {
  const result = game.mode === 'ice' ? '消除了 9 个冰块。' : t('result', { points: game.points, total: practiceLimit() });
  const track = groupedPractices[game.practice];
  if (game.allStage) {
    app.innerHTML = '<section class="stage done"><h1>' + t('complete') + '</h1><p>' + result +
      '</p><button class="primary" data-action="practice-map">' + t('practiceMap') + '</button></section>';
    return;
  }
  app.innerHTML = '<section class="stage done"><div class="stars" aria-hidden="true">✦</div><h1>' + t('complete') +
    '</h1><p>' + result + '</p><button class="primary" data-action="again">' + t('again') +
    '</button><button class="plain" data-action="' + (track ? game.practice : 'home') + '">' +
    t(track?.choose || 'backHome') + '</button><button class="plain" data-action="practice-map">' +
    t('practiceMap') + '</button></section>';
}

function advance(skip = false) {
  const limit = practiceLimit();
  const eligible = game.mode === 'ice' ? game.cleared.size === 3 : game.solved || (skip && game.audioFailed);
  if (!eligible) return;
  stopAudio();
  if (++game.index === limit) {
    renderComplete();
  } else if (game.mode === 'ice') {
    iceRound();
    startListening();
  } else {
    spellingRound();
    if (!game.reading) playSpelling();
  }
}

document.querySelector('#home').addEventListener('click', home);
settingsButton.addEventListener('click', () => {
  if (settingsPanel.hidden) openSettings();
  else closeSettings();
});
settingsPanel.addEventListener('change', event => {
  const { name, value } = event.target;
  if (!(name === 'language' && Object.hasOwn(languages, value)) &&
      !(name === 'voice' && Object.hasOwn(voices, value)) &&
      !(name === 'combinationMode' && ['split', 'merged'].includes(value)) &&
      !(name === 'spellingAid' && ['tiles', 'blank'].includes(value))) return;
  stopAudio();
  preferences[name] = value;
  try {
    localStorage.setItem('cvc-preferences', JSON.stringify(preferences));
  } catch {
    // Keep the selection for the current page.
  }
  if (name === 'language') {
    updateHeader();
    renderSettings();
    settingsPanel.querySelector('[name="language"]:checked').focus();
  } else if (name === 'voice') {
    settingsPanel.querySelector('#preview-status').textContent = '';
    refreshOfflineStatus();
  }
});
settingsPanel.addEventListener('click', event => {
  const action = event.target.closest('button')?.dataset.settings;
  if (action === 'done') closeSettings();
  if (action === 'download-offline') downloadPractice();
  if (action === 'preview') {
    const feedback = settingsPanel.querySelector('#preview-status');
    feedback.textContent = '';
    play('sit', () => { feedback.textContent = t('previewFailed'); });
  }
});
app.addEventListener('click', event => {
  if (suppressClick) return;
  const button = event.target.closest('button');
  if (!button || button.disabled) return;
  if (game?.mode === 'reading-lab' && button.dataset.action?.startsWith('reading-')) {
    readingAction(button.dataset);
    return;
  }
  if (button.dataset.tile !== undefined) {
    const id = Number(button.dataset.tile);
    game.selected = game.selected === id ? null : id;
    renderSpelling();
    return;
  }
  if (button.dataset.slot !== undefined) {
    const index = Number(button.dataset.slot);
    const occupant = game.slots[index];
    if (game.selected === null && occupant) place(occupant.id, null);
    else if (game.selected !== null) place(game.selected, index);
    return;
  }
  if (Object.hasOwn(groupedPractices, button.dataset.action)) {
    renderGroupChoices(button.dataset.action);
    return;
  }
  switch (button.dataset.action) {
    case 'home': home(); break;
    case 'practice-map': renderPracticeMap(); break;
    case 'practice-all': startPracticeAll(button.dataset.stage); break;
    case 'reading-lab': startReading(); break;
    case 'spelling': start('spelling'); break;
    case 'team-group': {
      const group = button.dataset.group;
      const track = groupedPractices[choosingPractice];
      if (track && (group === 'mixed' || Object.hasOwn(track.bank, group) || (track.sounds && Object.hasOwn(track.sounds, group)))) {
        start('spelling', choosingPractice, group);
      }
      break;
    }
    case 'ice': if (iceEnabled) start('ice'); break;
    case 'play': playSpelling(); break;
    case 'toggle-reading':
      stopAudio();
      game.reading = !game.reading;
      renderSpelling();
      break;
    case 'submit': submit(); break;
    case 'show-spelling-answer':
      if (game?.mode === 'spelling' && !game.solved && game.answerHelp === 'available') {
        game.answerHelp = 'shown';
        app.querySelector('#spelling-answer').textContent = t('spellingAnswer', { word: game.word });
        button.hidden = true;
      }
      break;
    case 'next': advance(); break;
    case 'skip': advance(true); break;
    case 'again': start(game.mode, game.practice, game.teamGroup); break;
    case 'listen': startListening(); break;
    case 'pause': pause(); break;
    case 'demo': demo(button.dataset.word); break;
  }
});

app.addEventListener('input', event => {
  if (!event.target.matches('#typed-spelling')) return;
  const answer = event.target.value.replace(/[^a-z]/gi, '').slice(0, game.word.length);
  if (answer !== event.target.value) event.target.value = answer;
  game.typedSpelling = answer;
  app.querySelectorAll('[data-typed-slot]').forEach((slot, i) => {
    slot.textContent = answer[i] || i + 1;
    slot.classList.toggle('typed-letter', Boolean(answer[i]));
  });
  app.querySelector('[data-blank-spelling] button[type="submit"]').disabled = answer.length !== game.word.length;
});

app.addEventListener('submit', event => {
  if (game?.mode === 'spelling' && event.target.matches('[data-blank-spelling]')) {
    event.preventDefault();
    submit();
    return;
  }
  if (game?.mode !== 'reading-lab' || !event.target.matches('[data-dictation]')) return;
  event.preventDefault();
  game.typed = app.querySelector('#dictation').value;
  const passage = passages[game.index];
  game.feedback = checkDictation(passage.sentences[passage.dictation], game.typed);
  if (game.feedback === 'dictationCorrect') recordPractice(sentenceWords(passage.sentences[passage.dictation]));
  renderReading();
  app.querySelector('#dictation').focus();
});

app.addEventListener('pointerdown', event => {
  if (game?.mode !== 'spelling' || game.solved || !event.isPrimary || event.button !== 0) return;
  const source = event.target.closest('[data-tile], [data-slot]');
  if (!source) return;
  const tile = source.dataset.tile ?? game.slots[Number(source.dataset.slot)]?.id;
  if (tile === undefined) return;
  const letter = game.letters.find(item => item.id === Number(tile)).letter;
  const pointer = event.pointerId;
  const startX = event.clientX;
  const startY = event.clientY;
  let ghost;
  source.setPointerCapture(pointer);

  function move(e) {
    if (e.pointerId !== pointer) return;
    if (!ghost && Math.hypot(e.clientX - startX, e.clientY - startY) < 8) return;
    if (!ghost) {
      ghost = document.createElement('div');
      ghost.className = 'tile ghost';
      ghost.textContent = letter;
      document.body.append(ghost);
    }
    ghost.style.left = e.clientX + 'px';
    ghost.style.top = e.clientY + 'px';
  }

  function cleanup() {
    ghost?.remove();
    source.removeEventListener('pointermove', move);
    source.removeEventListener('pointerup', finish);
    source.removeEventListener('pointercancel', finish);
    cancelDrag = undefined;
  }

  function finish(e) {
    if (e.pointerId !== pointer) return;
    cleanup();
    if (!ghost) return;
    suppressClick = true;
    setTimeout(() => { suppressClick = false; }, 0);
    if (e.type !== 'pointerup') return;
    const target = document.elementFromPoint(e.clientX, e.clientY);
    const slot = target?.closest('[data-slot]');
    if (slot) place(Number(tile), Number(slot.dataset.slot));
    else if (target?.closest('[data-tray]')) place(Number(tile), null);
  }

  cancelDrag?.();
  cancelDrag = cleanup;
  source.addEventListener('pointermove', move);
  source.addEventListener('pointerup', finish);
  source.addEventListener('pointercancel', finish);
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden && game?.mode === 'ice' && (speech || game.demo)) pause();
});
window.addEventListener('pagehide', () => {
  if (game?.mode === 'ice' && (speech || game.demo)) pause();
  else stopAudio();
});
updateHeader();
home();
