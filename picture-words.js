import { languages } from './locale.js';
import { additionalPictureWords } from './picture-words-extra.js';
import { vowelTeamCards } from './vowel-teams.js';
import { extraVowelCards } from './vowel-teams-extra.js';
import { rControlledCards } from './r-controlled.js';
import { expandedCards } from './expanded-words.js';
import { consonantCombinations, consonantCombinationCards } from './consonant-combinations.js';
import { blendCards } from './blends.js';
import { extraBlendCards } from './blends-extra.js';
import { silentECards } from './silent-e.js';
import { advancedConsonantCards } from './advanced-consonants.js';
import { moreVowelCards } from './vowels-more.js';
import { quietLetterCards } from './quiet-letters.js';
import { syllableCards } from './syllables.js';
import { wordPartCards } from './word-parts.js';
import { readingCards } from './reading.js';

// Row order matches the 5 × 3 illustration sheet.
// Definitions are ordered English, Simplified Chinese, Traditional Chinese.
export const pictureWords = {
  cat: ['A small animal that meows.', '猫，会喵喵叫的小动物。', '貓，會喵喵叫的小動物。'],
  pen: ['A tool for writing with ink.', '笔，用墨水写字的工具。', '筆，用墨水寫字的工具。'],
  pin: ['A small, sharp point used to hold things in place.', '大头针，用来把东西固定住。', '大頭針，用來把東西固定住。'],
  dog: ['An animal that barks.', '狗，会汪汪叫的动物。', '狗，會汪汪叫的動物。'],
  sun: ['The bright star that gives us daylight.', '太阳，白天给我们光和热。', '太陽，白天給我們光和熱。'],
  map: ['A drawing that shows where places are.', '地图，画出不同地方的位置。', '地圖，畫出不同地方的位置。'],
  bed: ['A place to sleep.', '床，用来睡觉。', '床，用來睡覺。'],
  pig: ['A farm animal with a round snout.', '猪，长着圆圆的鼻子。', '豬，長著圓圓的鼻子。'],
  pot: ['A deep container used for cooking.', '锅，用来煮食物。', '鍋，用來煮食物。'],
  cup: ['A small container for drinking.', '杯子，用来喝水。', '杯子，用來喝水。'],
  tap: ['To hit something lightly.', '轻轻敲一下。', '輕輕敲一下。'],
  pet: ['An animal you keep and care for at home.', '宠物，养在家里、需要照顾的小动物。', '寵物，養在家裡、需要照顧的小動物。'],
  dig: ['To make a hole in the ground.', '挖，在地上挖个洞。', '挖，在地上挖個洞。'],
  hop: ['To make a small jump on one foot.', '单脚轻轻跳一下。', '單腳輕輕跳一下。'],
  mug: ['A drinking cup with a handle.', '马克杯，有把手的杯子。', '馬克杯，有把手的杯子。'],
};

const sampleOrder = Object.keys(pictureWords);
const languageOrder = Object.keys(languages);
const consonantOrder = Object.values(consonantCombinations).flat();

export function getWordCard(word, language) {
  const entry = readingCards[word] || wordPartCards[word] || syllableCards[word] || quietLetterCards[word] || moreVowelCards[word] || advancedConsonantCards[word] || silentECards[word] || blendCards[word] || extraBlendCards[word] || expandedCards[word] || rControlledCards[word] || extraVowelCards[word] || vowelTeamCards[word] || additionalPictureWords[word];
  const consonantCard = consonantCombinationCards[word];
  const index = consonantOrder.indexOf(word);
  const sheet = Math.floor(index / 15) + 1;
  const usesConsonantSheet = !entry && index >= 0;
  const cell = entry ? entry.cell : usesConsonantSheet ? index % 15 : sampleOrder.indexOf(word);
  const meanings = entry ? entry.meaning : consonantCard || pictureWords[word];
  if (!meanings) return null;
  const columns = entry?.columns || 5;
  const rows = entry?.rows || 3;
  return {
    image: usesConsonantSheet ? './pictures/consonants-' + sheet + '.jpg' :
      entry?.image || './pictures/cvc-sheet' + (entry ? '-' + entry.sheet : '') + '.jpg',
    singleRow: usesConsonantSheet && sheet === 6,
    x: columns > 1 ? (cell % columns) * 100 / (columns - 1) : 0,
    y: rows > 1 ? Math.floor(cell / columns) * 100 / (rows - 1) : 0,
    backgroundSize: entry?.columns ? columns * 100 + '% ' + rows * 100 + '%' : '',
    definition: meanings[languageOrder.indexOf(language)],
  };
}

