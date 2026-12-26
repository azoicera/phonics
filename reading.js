export const reviewWords = {
  cvc: ['fox', 'mat', 'cap', 'sit', 'dog', 'hop', 'bed', 'pig'],
  blends: ['frog', 'pond', 'plant', 'hand', 'block', 'flag', 'swim', 'trust'],
  digraphs: ['ship', 'think', 'this', 'duck', 'sing', 'chin', 'brush', 'wheel'],
  'vowel-teams': ['rain', 'boat', 'book', 'moon', 'bread', 'seed', 'soap', 'boil'],
  'silent-e': ['kite', 'gate', 'cake', 'cube', 'flute', 'hope', 'bike', 'plane'],
  'r-controlled': ['car', 'bird', 'fork', 'fern', 'fur', 'star', 'storm', 'shirt'],
  'word-parts': ['jumped', 'played', 'dogs', 'runs', 'washes', 'wanted', 'brushes', 'happiest'],
};

export const readingCards = {
  ...Object.fromEntries(Object.entries({
    trust: ['Believe that someone will do what is right or safe.', '信任。', '信任。'],
    hope: ['Want something to happen and believe that it could.', '希望。', '希望。'],
    brushes: ['More than one tool with bristles.', '多把刷子。', '多把刷子。'],
  }).map(([word, meaning], cell) => [word, { cell, image: './pictures/supplement-review.jpg', columns: 3, rows: 1, meaning }])),
  fox: { cell: 6, image: './pictures/reading-1.jpg', meaning: ['A wild animal with a bushy tail.', '狐狸。', '狐狸。'] },
  mat: { cell: 8, image: './pictures/reading-1.jpg', meaning: ['A small rug or pad.', '垫子。', '墊子。'] },
  on: { cell: 8, image: './pictures/reading-1.jpg', meaning: ['Resting on top of something, like the cat on the mat.', '在……上面。', '在……上面。'] },
  pond: { cell: 9, image: './pictures/reading-1.jpg', meaning: ['A small area of still water.', '池塘。', '池塘。'] },
  fell: { cell: 0, image: './pictures/supplement-fell.jpg', columns: 1, rows: 1, meaning: ['Moved down to the ground. The past tense of fall.', '掉下来了；fall 的过去式。', '掉下來了；fall 的過去式。'] },
};

export const passages = [
  {
    id: 'cat-mat', level: 'readingLevel1', title: 'The cat',
    sentences: ['The cat sat on the mat.', 'This cat can nap.'], dictation: 0,
    question: 'Who sat on the mat?', options: ['cat', 'dog', 'fox'], answer: 'cat', review: 'cvc',
  },
  {
    id: 'frog-jump', level: 'readingLevel2', title: 'The frog',
    sentences: ['The frog can jump.', 'The frog can swim.', 'The frog can hop.'], dictation: 1,
    question: 'Who can swim?', options: ['cat', 'fox', 'frog'], answer: 'frog', review: 'blends',
  },
  {
    id: 'kite-gate', level: 'readingLevel3', title: 'The kite',
    sentences: ['The kite flew.', 'The kite hit the gate.', 'The kite fell.'], dictation: 1,
    question: 'What hit the gate?', options: ['kite', 'hat', 'truck'], answer: 'kite', review: 'silent-e',
  },
  {
    id: 'dogs-ran', level: 'readingLevel3', title: 'The dogs',
    sentences: ['The cat jumped.', 'The dogs ran.', 'The dogs can run.'], dictation: 0,
    question: 'Who jumped?', options: ['cat', 'dogs', 'frog'], answer: 'cat', review: 'word-parts',
  },
];

export function sentenceWords(text) {
  return text.toLowerCase().match(/[a-z]+/g) || [];
}

export function checkDictation(expected, input) {
  const words = sentenceWords(expected);
  const typed = sentenceWords(input);
  if (words.join(' ') === typed.join(' ')) return 'dictationCorrect';
  if (typed.length < words.length) return 'dictationMissing';
  if (typed.length > words.length) return 'dictationExtra';
  if ([...words].sort().join(' ') === [...typed].sort().join(' ')) return 'dictationOrder';
  return 'dictationSpelling';
}
