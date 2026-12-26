export const silentE = {
  a_e: ['cape', 'cake', 'gate', 'tape', 'blade', 'plate', 'plane'],
  i_e: ['kite', 'lime', 'bike', 'smile', 'white'],
  o_e: ['hose', 'cone', 'stone', 'bone', 'phone'],
  'u_e · /juː/': ['cube', 'cute'],
  'u_e · /uː/': ['flute', 'rule', 'plume'],
  e_e: ['theme'],
  exceptions: ['have', 'give'],
};

export const silentEExamples = {
  cape: ['cap → cape', 'The cape is red.'],
  kite: ['kit → kite', 'The kite is white.'],
  hose: ['', 'I have a hose.'],
  cube: ['cub → cube', 'The cube is big.'],
  flute: ['', 'I have a flute.'],
  cake: ['cake / rain', 'I can bake a cake.'],
};

export const silentECards = Object.fromEntries([
  ["cape",0,"A loose piece of clothing that hangs from the shoulders.","披风","披風"],
  ["cake",1,"A sweet food baked in an oven.","蛋糕","蛋糕"],
  ["gate",2,"A door in a fence.","大门","大門"],
  ["tape",3,"A strip that sticks to things.","胶带","膠帶"],
  ["kite",4,"A light toy that flies on a string.","风筝","風箏"],
  ["lime",5,"A small green citrus fruit.","青柠","萊姆"],
  ["bike",6,"A vehicle with two wheels and pedals.","自行车","腳踏車"],
  ["hose",9,"A long flexible tube for carrying water.","水管","水管"],
  ["cone",10,"A shape with a round base and a pointed top.","圆锥","圓錐"],
  ["stone",11,"A hard piece of rock.","石头","石頭"],
  ["bone",12,"A hard part inside the body that makes up the skeleton.","骨头","骨頭"],
  ["cube",13,"A solid shape with six equal square sides.","立方体","立方體"],
  ["flute",14,"An instrument you play by blowing across a hole.","长笛","長笛"],
  ["cute",15,"Sweet or lovely to look at.","可爱的","可愛的"],
  ["rule",16,"An instruction that says what people should do.","规则","規則"],
  ["theme",17,"The main idea of a story, event or display.","主题","主題"],
  ["give",18,"Hand something to someone else.","给","給"],
  ["have",19,"Own or hold something.","有","有"],
].map(([word, index, ...meaning]) => [
  word,
  { image: './pictures/silent-e-' + (Math.floor(index / 15) + 1) + '.jpg', cell: index % 15, meaning },
]));
