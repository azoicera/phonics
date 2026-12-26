export const languages = {
  en: 'English',
  'zh-Hans': '简体中文',
  'zh-Hant': '繁體中文',
};

export const voices = {
  'us-female': { label: 'usFemale', folder: '' },
  'us-male': { label: 'usMale', folder: 'us-male/' },
  'uk-female': { label: 'ukFemale', folder: 'uk-female/' },
  'uk-male': { label: 'ukMale', folder: 'uk-male/' },
};

const copy = {
  brand: ['Phonics Island', '拼读小岛', '拼讀小島'],
  heading: ['Ready to practise?', '开始拼读练习', '開始拼讀練習'],
  intro: ['Listen, then put the letters in order.', '听一听，再把字母拼成单词。', '聽一聽，再把字母拼成單字。'],
  cvcMode: ['CVC words', 'CVC 拼读', 'CVC 拼讀'],
  modeDescription: ['Listen and spell words with short vowels.', '听音拼写含短元音的单词。', '聽音拼寫含短母音的單字。'],
  vowelMode: ['Vowel teams', '元音字母组合', '母音字母組合'],
  vowelDescription: ['Practise one vowel team or mix several together.', '可以单练一种拼写，也可以混合练习。', '可以單練一種拼寫，也可以混合練習。'],
  chooseVowels: ['Choose a vowel team', '选择元音组合', '選擇母音組合'],
  chooseSound: ['Practise one sound', '按读音单练', '按讀音單練'],
  mixedVowels: ['Mixed vowel teams', '混合练习', '混合練習'],
  rMode: ['R-controlled vowels', 'R 控制元音', 'R 控制母音'],
  rDescription: ['Listen and spell words with ar, or, er, ir and ur.', '听音拼写含 ar、or、er、ir、ur 的单词。', '聽音拼寫含 ar、or、er、ir、ur 的單字。'],
  chooseR: ['Choose an R-controlled group', '选择 R 控制元音组合', '選擇 R 控制母音組合'],
  mixedR: ['Mixed R-controlled vowels', 'R 控制元音混合练习', 'R 控制母音混合練習'],
  wordCount: ['{count} words', '{count} 个词', '{count} 個單字'],
  cvc: ['English phonics', '英语自然拼读', '英語自然拼讀'],
  home: ['Home', '首页', '首頁'],
  settings: ['Settings', '设置', '設定'],
  settingsDone: ['Done', '完成', '完成'],
  displayLanguage: ['Display language', '显示语言', '顯示語言'],
  voice: ['Pronunciation voice', '发音声音', '發音語音'],
  usFemale: ['American English · Female', '美式英语 · 女声', '美式英語 · 女聲'],
  usMale: ['American English · Male', '美式英语 · 男声', '美式英語 · 男聲'],
  ukFemale: ['British English · Female', '英式英语 · 女声', '英式英語 · 女聲'],
  ukMale: ['British English · Male', '英式英语 · 男声', '英式英語 · 男聲'],
  preview: ['Preview voice', '试听声音', '試聽語音'],
  previewFailed: ['Could not play the preview. Try again.', '试听播放失败，请重试。', '試聽播放失敗，請再試一次。'],
  progress: ['Question {current} of {total}', '第 {current} 题，共 {total} 题', '第 {current} 題，共 {total} 題'],
  instructions: ['Tap the speaker, then put the letters in order.', '点喇叭听单词，再把字母排进空格。', '點喇叭聽單字，再把字母排進空格。'],
  retryAudio: ['Retry audio', '重试播放', '重試播放'],
  listen: ['Listen', '听单词', '聽單字'],
  listenAgain: ['Listen again', '重听发音', '重聽發音'],
  nextQuestion: ['Next', '下一题', '下一題'],
  slots: ['Letter slots', '单词空格', '單字空格'],
  filledSlot: ['Slot {number}, {letter}', '第 {number} 格，{letter}', '第 {number} 格，{letter}'],
  emptySlot: ['Slot {number}, empty', '第 {number} 格，空', '第 {number} 格，空'],
  tiles: ['Available letters', '待排字母', '待排字母'],
  stars: ['Three stars', '三颗星', '三顆星'],
  next: ['Continue', '继续', '繼續'],
  submit: ['Check', '提交', '提交'],
  skip: ['Skip this word', '跳过这题', '跳過這題'],
  audioFailed: ['Could not play the word. Try again.', '单词没播出来，请重试。', '單字未能播放，請再試一次。'],
  retrySpelling: ['Listen again and try a different order.', '再听一次，换一换字母的顺序。', '再聽一次，換一換字母的順序。'],
  correct: ['Excellent! You got it!', 'Excellent！拼对了！', 'Excellent！拼對了！'],
  result: ['You spelled {points} of {total} words correctly.', '拼对 {points} / {total} 题。', '拼對 {points} / {total} 題。'],
  complete: ['Practice complete!', '练习完成！', '練習完成！'],
  again: ['Play again', '再玩一次', '再玩一次'],
  backHome: ['Back to home', '返回首页', '返回首頁'],
};

export function translate(language, key, values = {}) {
  const index = Object.keys(languages).indexOf(language);
  return copy[key][Math.max(index, 0)].replace(/\{(\w+)\}/g, (_, name) => values[name]);
}
