export const syllables = {
  compound: ['sunset', 'suitcase'],
  closed: ['kitten', 'muffin', 'cactus', 'napkin'],
  open: ['robot', 'open'],
  'silent-e': ['invite'],
  'vowel-team': ['rainbow'],
  'r-controlled': ['garden'],
  'consonant-le': ['table'],
  'stress-and-schwa': ['banana', 'violin', 'lemon'],
};

// Stress counts from one; parts give child-friendly written syllable divisions.
export const syllableDetails = {
  sunset: { parts: ["sun","set"], stress: 1 },
  robot: { parts: ["ro","bot"], stress: 1 },
  invite: { parts: ["in","vite"], stress: 2 },
  rainbow: { parts: ["rain","bow"], stress: 1 },
  garden: { parts: ["gar","den"], stress: 1 },
  table: { parts: ["ta","ble"], stress: 1 },
  banana: { parts: ["ba","na","na"], stress: 2, weak: 'ba, na (1, 3)' },
  open: { parts: ["o","pen"], stress: 1 },
  suitcase: { parts: ["suit","case"], stress: 1 },
  kitten: { parts: ["kit","ten"], stress: 1 },
  muffin: { parts: ["muf","fin"], stress: 1 },
  cactus: { parts: ["cac","tus"], stress: 1 },
  violin: { parts: ["vi","o","lin"], stress: 3 },
  lemon: { parts: ["lem","on"], stress: 1, weak: 'on (2)' },
  napkin: { parts: ["nap","kin"], stress: 1 },
};

export const syllableCards = {
  sunset: { cell: 0, image: './pictures/syllables-1.jpg', meaning: ["The time when the sun goes down.","日落","日落"] },
  robot: { cell: 1, image: './pictures/syllables-1.jpg', meaning: ["A machine that can do tasks.","机器人","機器人"] },
  invite: { cell: 2, image: './pictures/syllables-1.jpg', meaning: ["Ask someone to come.","邀请","邀請"] },
  rainbow: { cell: 3, image: './pictures/syllables-1.jpg', meaning: ["An arc of colours seen in the sky.","彩虹","彩虹"] },
  garden: { cell: 4, image: './pictures/syllables-1.jpg', meaning: ["A place to grow plants.","花园","花園"] },
  table: { cell: 5, image: './pictures/syllables-1.jpg', meaning: ["A piece of furniture with a flat top.","桌子","桌子"] },
  banana: { cell: 6, image: './pictures/syllables-1.jpg', meaning: ["A long fruit with a yellow skin.","香蕉","香蕉"] },
  open: { cell: 7, image: './pictures/syllables-1.jpg', meaning: ["Move something so that you can get in or see inside.","打开","打開"] },
  suitcase: { cell: 8, image: './pictures/syllables-1.jpg', meaning: ["A case used to carry things when travelling.","行李箱","行李箱"] },
  kitten: { cell: 9, image: './pictures/syllables-1.jpg', meaning: ["A young cat.","小猫","小貓"] },
  muffin: { cell: 10, image: './pictures/syllables-1.jpg', meaning: ["A small round baked snack.","松饼","瑪芬"] },
  cactus: { cell: 11, image: './pictures/syllables-1.jpg', meaning: ["A plant that often has spines and grows in dry places.","仙人掌","仙人掌"] },
  violin: { cell: 12, image: './pictures/syllables-1.jpg', meaning: ["A small string instrument played with a bow.","小提琴","小提琴"] },
  lemon: { cell: 13, image: './pictures/syllables-1.jpg', meaning: ["A sour yellow fruit.","柠檬","檸檬"] },
  napkin: { cell: 14, image: './pictures/syllables-1.jpg', meaning: ["A small piece of cloth or paper used at a meal.","餐巾","餐巾"] },
};
