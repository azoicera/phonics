import { extraBlends } from './blends-extra.js';

export const blends = {
  bl: ["black","blow","blue","block","blink","blank","blade","blanket"],
  pl: ["play","ploy","plant","plum","plug","plate","plume","plane"],
  br: ["brick","bright","broom","brush","brew","bread","branch","bridge"],
  tr: ["train","trail","tray","tree","tried","truck","true","track"],
  st: ["star","steam","stern","stew","storm","straw","string","stick"],
  sp: ["spray","spoon","spot","spin","spill","spell","spike","space"],
  ...extraBlends,
};

const meanings = {
  block: ["A solid piece used for building.","积木","積木"],
  blink: ["To close and quickly reopen your eyes.","眨眼","眨眼"],
  blank: ["With nothing written on it.","空白的","空白的"],
  blade: ["One long, narrow leaf of grass.","草叶","草葉"],
  blanket: ["A warm cover for a bed.","毯子","毯子"],
  plant: ["A living thing that usually grows in soil.","植物","植物"],
  plum: ["A round fruit with a stone inside.","李子","李子"],
  plug: ["The part that connects a cable to a socket.","插头","插頭"],
  plate: ["A flat dish for serving food.","盘子","盤子"],
  plume: ["A large decorative feather.","羽饰","羽飾"],
  plane: ["A vehicle that flies.","飞机","飛機"],
  bread: ["A food made by baking dough.","面包","麵包"],
  branch: ["A part that grows out from a tree trunk.","树枝","樹枝"],
  bridge: ["A structure that lets people cross over water or a road.","桥","橋"],
  track: ["Rails that a train runs on.","铁轨","鐵軌"],
  stick: ["A small piece of wood.","木棍","木棍"],
  spoon: ["A tool with a small bowl for eating or stirring.","勺子","湯匙"],
  spot: ["A small mark of a different colour.","斑点","斑點"],
  spin: ["To turn round and round.","旋转","旋轉"],
  spill: ["To let liquid fall out of a container.","洒出","灑出"],
  spell: ["To put the letters of a word in order.","拼写","拼寫"],
  spike: ["A long, sharp point.","尖刺","尖刺"],
  space: ["The region beyond Earth's atmosphere.","太空","太空"],
};

export const blendCards = Object.fromEntries(Object.entries(meanings).map(([word, meaning], index) => [
  word,
  index < 15
    ? { meaning, cell: index, image: './pictures/blends-1.jpg' }
    : { meaning, cell: index - 15, image: './pictures/blends-2.jpg', columns: 4, rows: 2 },
]));
