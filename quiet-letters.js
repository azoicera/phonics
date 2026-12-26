export const quietLetters = {
  'kn': ["knee","knife"],
  'wr': ["write","wrist"],
  'gn': ["gnome","sign"],
  'mb': ["lamb","comb","crumb"],
  'gh-silent': ["high","light","night"],
  'gh-f': ["laugh"],
  'exceptions': ["one","said","was"],
};

// Zero-based positions to highlight when seeing the word before listening.
export const quietLetterHints = {
  knee: [0], knife: [0], write: [0], wrist: [0], gnome: [0], sign: [2],
  lamb: [3], comb: [3], crumb: [4], high: [2, 3], light: [2, 3], night: [2, 3],
  laugh: [3, 4], one: [0, 2], said: [1, 2], was: [1, 2],
};

export const quietLetterCards = {
  knee: { cell: 0, image: './pictures/quiet-1.jpg', meaning: ["The joint in the middle of your leg.","膝盖","膝蓋"] },
  write: { cell: 1, image: './pictures/quiet-1.jpg', meaning: ["Make words with a pen or pencil.","写","寫"] },
  gnome: { cell: 2, image: './pictures/quiet-1.jpg', meaning: ["A tiny person in stories or a statue of one.","小矮人","小矮人"] },
  lamb: { cell: 3, image: './pictures/quiet-1.jpg', meaning: ["A young sheep.","小羊","小羊"] },
  laugh: { cell: 4, image: './pictures/quiet-1.jpg', meaning: ["Make a sound when something is funny.","大笑","大笑"] },
  wrist: { cell: 5, image: './pictures/quiet-1.jpg', meaning: ["The joint between your hand and arm.","手腕","手腕"] },
  knife: { cell: 6, image: './pictures/quiet-1.jpg', meaning: ["A tool for cutting.","刀","刀"] },
  sign: { cell: 7, image: './pictures/quiet-1.jpg', meaning: ["An object that gives information or directions.","标志","標誌"] },
  comb: { cell: 8, image: './pictures/quiet-1.jpg', meaning: ["A tool with teeth that tidies hair.","梳子","梳子"] },
  crumb: { cell: 9, image: './pictures/quiet-1.jpg', meaning: ["A tiny piece of bread or cake.","碎屑","碎屑"] },
  one: { cell: 10, image: './pictures/quiet-1.jpg', meaning: ["The number before two.","一","一"] },
  was: { cell: 11, image: './pictures/quiet-1.jpg', meaning: ["The past form of am or is.","是，过去式","是，過去式"] },
  said: { cell: 12, image: './pictures/quiet-1.jpg', meaning: ["Spoke some words in the past.","说了","說了"] },
};
