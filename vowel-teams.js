import { extraVowelTeams } from './vowel-teams-extra.js';
import { expandedGroups } from './expanded-words.js';

const baseVowelTeams = {
  ai: ["rain","mail","nail","sail","tail","rail","pail","bait","chain","paint"],
  oa: ["boat","coat","goat","road","soap","loaf","toad","coal","oak","float"],
  ee: ["bee","tree","feet","seed","see","keep","deep","green","sheep","sleep"],
  ea: ["tea","sea","leaf","eat","meat","beak","peach","beach","bean","seal"],
  oo: ["moon","book","food","cook","pool","foot","cool","wood","boot","hood"],
  ...extraVowelTeams,
};

const soundAdditions = {
  'oo-moon': ['soon'],
  'oo-book': ['good', 'stood'],
  'ow-snow': ['show'],
  'ow-cow': ['brown', 'down'],
};

export const vowelTeams = Object.fromEntries(Object.entries(baseVowelTeams).map(
  ([group, list]) => [group, [...list, ...expandedGroups[group],
    ...Object.entries(soundAdditions).filter(([sound]) => sound.startsWith(group + '-')).flatMap(([, words]) => words)]],
));

export const vowelSoundGroups = {
  'oo-moon': ['moon', 'food', 'pool', 'cool', 'boot', 'broom', 'scoop', ...soundAdditions['oo-moon']],
  'oo-book': ['book', 'cook', 'foot', 'wood', 'hood', 'hook', ...soundAdditions['oo-book']],
  'ow-snow': ['snow', 'blow', 'grow', 'low', 'slow', 'bowl', 'flow', ...soundAdditions['ow-snow']],
  'ow-cow': ['cow', 'how', 'now', 'owl', 'town', 'crown', ...soundAdditions['ow-cow']],
};

export const vowelTeamCards = {
  ...Object.fromEntries(Object.entries({
    soon: ['In a short time.', '很快；不久。', '很快；不久。'],
    good: ['Right, nice or pleasing.', '好的。', '好的。'],
    stood: ['Was on your feet.', '站着；stand 的过去式。', '站著；stand 的過去式。'],
    show: ['Let someone see something.', '给别人看。', '給別人看。'],
    brown: ['The colour of wood or chocolate.', '棕色。', '棕色。'],
    down: ['Towards a lower place.', '向下。', '向下。'],
  }).map(([word, meaning], cell) => [word, { cell, image: './pictures/supplement-vowel-sounds.jpg', columns: 3, rows: 2, meaning }])),
  rain: {"image":"./pictures/teams-1.jpg","cell":0,"meaning":["Water that falls from clouds.","雨，从云里落下的水滴。","雨，從雲裡落下的水滴。"]},
  mail: {"image":"./pictures/teams-1.jpg","cell":1,"meaning":["Letters and parcels that are sent or delivered.","邮件，寄出的信件或包裹。","郵件，寄出的信件或包裹。"]},
  nail: {"image":"./pictures/teams-1.jpg","cell":2,"meaning":["A small metal pin you hammer into wood.","钉子，可以用锤子敲进木头。","釘子，可以用錘子敲進木頭。"]},
  sail: {"image":"./pictures/teams-1.jpg","cell":3,"meaning":["A large piece of cloth that catches the wind to move a boat.","船帆，靠风推动船前进。","船帆，靠風推動船前進。"]},
  tail: {"image":"./pictures/teams-1.jpg","cell":4,"meaning":["The part that sticks out from the back of an animal.","尾巴，长在动物身后。","尾巴，長在動物身後。"]},
  rail: {"image":"./pictures/teams-1.jpg","cell":5,"meaning":["A metal track that a train runs on.","铁轨，火车在上面行驶。","鐵軌，火車在上面行駛。"]},
  pail: {"image":"./pictures/teams-1.jpg","cell":6,"meaning":["A bucket with a handle.","小桶，有提手的桶。","小桶，有提把的桶。"]},
  bait: {"image":"./pictures/teams-1.jpg","cell":7,"meaning":["Food used to attract a fish or another animal.","诱饵，用来引来鱼或其他动物。","誘餌，用來引來魚或其他動物。"]},
  chain: {"image":"./pictures/teams-1.jpg","cell":8,"meaning":["A line of metal rings joined together.","链条，由一环环扣在一起。","鏈條，由一環環扣在一起。"]},
  paint: {"image":"./pictures/teams-1.jpg","cell":9,"meaning":["Coloured liquid you brush onto a surface.","颜料，可以刷出颜色。","顏料，可以刷出顏色。"]},
  boat: {"image":"./pictures/teams-1.jpg","cell":10,"meaning":["A small craft that travels on water.","船，可以在水上行驶。","船，可以在水上行駛。"]},
  coat: {"image":"./pictures/teams-1.jpg","cell":11,"meaning":["A garment you wear over your other clothes.","外套，穿在其他衣服外面。","外套，穿在其他衣服外面。"]},
  goat: {"image":"./pictures/teams-1.jpg","cell":12,"meaning":["A farm animal with hooves that often has horns.","山羊，有蹄，通常也有角。","山羊，有蹄，通常也有角。"]},
  road: {"image":"./pictures/teams-1.jpg","cell":13,"meaning":["A way that vehicles travel along.","道路，车子可以在上面行驶。","道路，車子可以在上面行駛。"]},
  soap: {"image":"./pictures/teams-1.jpg","cell":14,"meaning":["Something you use with water to wash.","肥皂，用水搓一搓可以清洁。","肥皂，用水搓一搓可以清潔。"]},
  loaf: {"image":"./pictures/teams-2.jpg","cell":0,"meaning":["A whole piece of bread before you slice it.","一整条还没切开的面包。","一整條還沒切開的麵包。"]},
  toad: {"image":"./pictures/teams-2.jpg","cell":1,"meaning":["An animal like a frog that often has bumpy skin.","蟾蜍，像青蛙，皮肤常有小疙瘩。","蟾蜍，像青蛙，皮膚常有小疙瘩。"]},
  coal: {"image":"./pictures/teams-2.jpg","cell":2,"meaning":["A black rock that can be burned for heat.","煤，一种能燃烧取暖的黑色石块。","煤，一種能燃燒取暖的黑色石塊。"]},
  oak: {"image":"./pictures/teams-2.jpg","cell":3,"meaning":["A tree that grows acorns.","橡树，会结橡子。","橡樹，會結橡實。"]},
  float: {"image":"./pictures/teams-2.jpg","cell":4,"meaning":["To stay on the surface of water without sinking.","漂浮，在水面上不沉下去。","漂浮，在水面上不沉下去。"]},
  bee: {"image":"./pictures/teams-2.jpg","cell":5,"meaning":["An insect that visits flowers and can make honey.","蜜蜂，会飞到花上采蜜。","蜜蜂，會飛到花上採蜜。"]},
  tree: {"image":"./pictures/teams-2.jpg","cell":6,"meaning":["A tall plant with a woody trunk and branches.","树，有树干和树枝的高大植物。","樹，有樹幹和樹枝的高大植物。"]},
  feet: {"image":"./pictures/teams-2.jpg","cell":7,"meaning":["The parts you stand on, one at the end of each leg.","双脚，foot 的复数。","雙腳，foot 的複數。"]},
  seed: {"image":"./pictures/teams-2.jpg","cell":8,"meaning":["A small part of a plant that can grow into a new plant.","种子，可以长成新的植物。","種子，可以長成新的植物。"]},
  see: {"image":"./pictures/teams-2.jpg","cell":9,"meaning":["To notice something with your eyes.","看见，用眼睛看到东西。","看見，用眼睛看到東西。"]},
  keep: {"image":"./pictures/teams-2.jpg","cell":10,"meaning":["To hold on to something and not give it away.","留着，把东西保留下来。","留著，把東西保留下來。"]},
  deep: {"image":"./pictures/teams-2.jpg","cell":11,"meaning":["Going a long way down below the surface.","深的，从表面往下有很长一段。","深的，從表面往下有很長一段。"]},
  green: {"image":"./pictures/teams-2.jpg","cell":12,"meaning":["The colour of grass and many leaves.","绿色，像青草的颜色。","綠色，像青草的顏色。"]},
  sheep: {"image":"./pictures/teams-2.jpg","cell":13,"meaning":["A farm animal with a thick woolly coat.","绵羊，身上长着厚厚的羊毛。","綿羊，身上長著厚厚的羊毛。"]},
  sleep: {"image":"./pictures/teams-2.jpg","cell":14,"meaning":["To rest with your eyes closed, like at night.","睡觉，闭着眼睛休息。","睡覺，閉著眼睛休息。"]},
  tea: {"image":"./pictures/teams-3.jpg","cell":0,"meaning":["A drink made by soaking tea leaves in hot water.","茶，用热水泡茶叶做成的饮品。","茶，用熱水泡茶葉做成的飲品。"]},
  sea: {"image":"./pictures/teams-3.jpg","cell":1,"meaning":["A large area of salty water.","海，一大片咸水。","海，一大片鹹水。"]},
  leaf: {"image":"./pictures/teams-3.jpg","cell":2,"meaning":["A flat part of a plant that grows on a stem or branch.","叶子，长在茎或树枝上。","葉子，長在莖或樹枝上。"]},
  eat: {"image":"./pictures/teams-3.jpg","cell":3,"meaning":["To put food in your mouth and swallow it.","吃，把食物放进嘴里咽下去。","吃，把食物放進嘴裡吞下去。"]},
  meat: {"image":"./pictures/teams-3.jpg","cell":4,"meaning":["Food that comes from the flesh of an animal.","肉，来自动物的食物。","肉，來自動物的食物。"]},
  beak: {"image":"./pictures/teams-3.jpg","cell":5,"meaning":["The hard part of a bird’s mouth.","鸟喙，鸟嘴坚硬的部分。","鳥喙，鳥嘴堅硬的部分。"]},
  peach: {"image":"./pictures/teams-3.jpg","cell":6,"meaning":["A soft, sweet fruit with fuzzy skin and a stone inside.","桃子，果皮有绒毛，里面有果核。","桃子，果皮有絨毛，裡面有果核。"]},
  beach: {"image":"./pictures/teams-3.jpg","cell":7,"meaning":["Sandy or pebbly land beside the water.","海滩，水边有沙子或小石子的地方。","海灘，水邊有沙子或小石子的地方。"]},
  bean: {"image":"./pictures/teams-3.jpg","cell":8,"meaning":["A seed, such as a kidney bean, that we can eat.","豆子，例如可以吃的红腰豆。","豆子，例如可以吃的紅腰豆。"]},
  seal: {"image":"./pictures/teams-3.jpg","cell":9,"meaning":["A sea animal with flippers.","海豹，在海里生活，用鳍游泳。","海豹，在海裡生活，用鰭游泳。"]},
  moon: {"image":"./pictures/teams-3.jpg","cell":10,"meaning":["The round object that goes around Earth and is often seen at night.","月亮，绕着地球转，夜里常能看到。","月亮，繞著地球轉，夜裡常能看到。"]},
  food: {"image":"./pictures/teams-3.jpg","cell":11,"meaning":["Things people or animals eat.","食物，人或动物可以吃的东西。","食物，人或動物可以吃的東西。"]},
  pool: {"image":"./pictures/teams-3.jpg","cell":12,"meaning":["A place filled with water for swimming.","游泳池，装着水，可以游泳。","游泳池，裝著水，可以游泳。"]},
  cool: {"image":"./pictures/teams-3.jpg","cell":13,"meaning":["A little cold, but not very cold.","凉爽，有一点凉。","涼爽，有一點涼。"]},
  boot: {"image":"./pictures/teams-3.jpg","cell":14,"meaning":["A shoe that covers your ankle and sometimes part of your leg.","靴子，能盖住脚踝，有的还盖住小腿。","靴子，能蓋住腳踝，有的還蓋住小腿。"]},
  book: {"image":"./pictures/teams-4.jpg","cell":0,"meaning":["Pages joined together for reading.","书，把许多页合在一起，可以阅读。","書，把許多頁合在一起，可以閱讀。"]},
  cook: {"image":"./pictures/teams-4.jpg","cell":1,"meaning":["To make food ready to eat by heating it.","烹饪，用加热的方式做食物。","烹飪，用加熱的方式做食物。"]},
  foot: {"image":"./pictures/teams-4.jpg","cell":2,"meaning":["The part at the end of one leg that you stand on.","一只脚，站立时踩在地上的部分。","一隻腳，站立時踩在地上的部分。"]},
  wood: {"image":"./pictures/teams-4.jpg","cell":3,"meaning":["The hard material that comes from trees.","木头，来自树木的硬材料。","木頭，來自樹木的硬材料。"]},
  hood: {"image":"./pictures/teams-4.jpg","cell":4,"meaning":["A piece of clothing attached to a coat that covers your head.","兜帽，连在外套上，可以罩住头。","兜帽，連在外套上，可以罩住頭。"]},
};
