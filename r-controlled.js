import { expandedGroups } from './expanded-words.js';

const baseRControlled = {
  ar: ["car","star","park","farm","barn"],
  or: ["fork","corn","horn","storm","port"],
  er: ["fern","herd","perch","herb","serve"],
  ir: ["bird","dirt","shirt","skirt","stir"],
  ur: ["fur","curl","turn","surf","burn"],
};

export const rControlled = Object.fromEntries(Object.entries(baseRControlled).map(
  ([group, list]) => [group, [...list, ...expandedGroups[group]]],
));

export const rControlledCards = {
  car: {"image":"./pictures/r-controlled-1.jpg","cell":0,"meaning":["A vehicle with wheels that people drive.","汽车，可以开的四轮交通工具。","汽車，可以開的四輪交通工具。"]},
  star: {"image":"./pictures/r-controlled-1.jpg","cell":1,"meaning":["A bright point you can see in the night sky.","星星，夜空中发亮的小点。","星星，夜空中發亮的小點。"]},
  park: {"image":"./pictures/r-controlled-1.jpg","cell":2,"meaning":["An outdoor place where people can walk or play.","公园，可以散步或玩耍的地方。","公園，可以散步或玩耍的地方。"]},
  farm: {"image":"./pictures/r-controlled-1.jpg","cell":3,"meaning":["A place where people grow food or raise animals.","农场，种植作物或饲养动物的地方。","農場，種植作物或飼養動物的地方。"]},
  barn: {"image":"./pictures/r-controlled-1.jpg","cell":4,"meaning":["A farm building for animals or hay.","谷仓，农场里放干草或养牲畜的房子。","穀倉，農場裡放乾草或養牲畜的房子。"]},
  fork: {"image":"./pictures/r-controlled-1.jpg","cell":5,"meaning":["A tool with points used to pick up food.","叉子，有几个尖齿，可以叉起食物。","叉子，有幾個尖齒，可以叉起食物。"]},
  corn: {"image":"./pictures/r-controlled-1.jpg","cell":6,"meaning":["A plant that grows ears of yellow kernels.","玉米，黄色的玉米粒长在棒子上。","玉米，黃色的玉米粒長在棒子上。"]},
  horn: {"image":"./pictures/r-controlled-1.jpg","cell":7,"meaning":["A hard, pointed part on the head of some animals.","角，有些动物头上硬硬尖尖的部分。","角，有些動物頭上硬硬尖尖的部分。"]},
  storm: {"image":"./pictures/r-controlled-1.jpg","cell":8,"meaning":["Weather with strong wind, heavy rain or thunder.","暴风雨，常有大风、大雨或雷声。","暴風雨，常有大風、大雨或雷聲。"]},
  port: {"image":"./pictures/r-controlled-1.jpg","cell":9,"meaning":["A place where ships stop by land.","港口，船只可以靠岸停泊的地方。","港口，船隻可以靠岸停泊的地方。"]},
  fern: {"image":"./pictures/r-controlled-1.jpg","cell":10,"meaning":["A plant with many small leaflets on each frond.","蕨类植物，叶片上有许多小叶。","蕨類植物，葉片上有許多小葉。"]},
  herd: {"image":"./pictures/r-controlled-1.jpg","cell":11,"meaning":["A group of animals moving or living together.","兽群，一起生活或移动的一群动物。","獸群，一起生活或移動的一群動物。"]},
  perch: {"image":"./pictures/r-controlled-1.jpg","cell":12,"meaning":["A place where a bird can sit and rest.","栖木，鸟可以停下来休息的地方。","棲木，鳥可以停下來休息的地方。"]},
  herb: {"image":"./pictures/r-controlled-1.jpg","cell":13,"meaning":["A plant used to add flavour to food.","香草，可以给食物增添香味。","香草，可以給食物增添香味。"]},
  serve: {"image":"./pictures/r-controlled-1.jpg","cell":14,"meaning":["To give someone food or drink.","端上，把食物或饮料送到别人面前。","端上，把食物或飲料送到別人面前。"]},
  bird: {"image":"./pictures/r-controlled-2.jpg","cell":0,"meaning":["An animal with feathers, wings and a beak.","鸟，有羽毛、翅膀和鸟嘴。","鳥，有羽毛、翅膀和鳥嘴。"]},
  dirt: {"image":"./pictures/r-controlled-2.jpg","cell":1,"meaning":["Loose earth or soil.","泥土，松散的土。","泥土，鬆散的土。"]},
  shirt: {"image":"./pictures/r-controlled-2.jpg","cell":2,"meaning":["A piece of clothing worn on the upper body.","衬衫，穿在上身的一种衣服。","襯衫，穿在上身的一種衣服。"]},
  skirt: {"image":"./pictures/r-controlled-2.jpg","cell":3,"meaning":["Clothing that hangs down from the waist.","裙子，从腰部往下垂。","裙子，從腰部往下垂。"]},
  stir: {"image":"./pictures/r-controlled-2.jpg","cell":4,"meaning":["To move a spoon around to mix something.","搅拌，用勺子转圈把东西混合。","攪拌，用湯匙轉圈把東西混合。"]},
  fur: {"image":"./pictures/r-controlled-2.jpg","cell":5,"meaning":["The soft hair covering some animals.","皮毛，有些动物身上软软的毛。","皮毛，有些動物身上軟軟的毛。"]},
  curl: {"image":"./pictures/r-controlled-2.jpg","cell":6,"meaning":["To bend into a round or spiral shape.","卷起来，弯成圈或螺旋形。","捲起來，彎成圈或螺旋形。"]},
  turn: {"image":"./pictures/r-controlled-2.jpg","cell":7,"meaning":["To change the direction you face or move.","转弯，改变前进或面对的方向。","轉彎，改變前進或面對的方向。"]},
  surf: {"image":"./pictures/r-controlled-2.jpg","cell":8,"meaning":["To ride waves on a board.","冲浪，站在板上随着海浪滑行。","衝浪，站在板上隨著海浪滑行。"]},
  burn: {"image":"./pictures/r-controlled-2.jpg","cell":9,"meaning":["To be damaged by heat or fire.","烧焦，被高温或火烤坏。","燒焦，被高溫或火烤壞。"]},
};
