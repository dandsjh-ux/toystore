/* ===== Game data: toys, vocabulary, shop items ===== */
const TOYS = [
  { id: 'ball',    en: 'ball',         zh: '球',       price: 6,  cost: 0,   colors: ['red'],    spell: 'ball' },
  { id: 'teddy',   en: 'teddy bear',   zh: '泰迪熊',   price: 7,  cost: 0,   colors: ['brown'],  spell: 'bear' },
  { id: 'car',     en: 'toy car',      zh: '玩具车',   price: 7,  cost: 0,   colors: ['blue'],   spell: 'car' },
  { id: 'kite',    en: 'kite',         zh: '风筝',     price: 6,  cost: 0,   colors: ['yellow'], spell: 'kite' },
  { id: 'doll',    en: 'doll',         zh: '娃娃',     price: 8,  cost: 15,  colors: ['pink'],   spell: 'doll' },
  { id: 'duck',    en: 'rubber duck',  zh: '橡皮鸭',   price: 6,  cost: 20,  colors: ['yellow'], spell: 'duck' },
  { id: 'robot',   en: 'robot',        zh: '机器人',   price: 10, cost: 25,  colors: ['grey'],   spell: 'robot' },
  { id: 'drum',    en: 'drum',         zh: '鼓',       price: 9,  cost: 30,  colors: ['red'],    spell: 'drum' },
  { id: 'dino',    en: 'dinosaur',     zh: '恐龙',     price: 10, cost: 35,  colors: ['green'],  spell: 'dinosaur' },
  { id: 'blocks',  en: 'blocks',       zh: '积木',     price: 8,  cost: 40,  colors: [],         spell: 'blocks', plural: true },
  { id: 'rope',    en: 'jump rope',    zh: '跳绳',     price: 7,  cost: 45,  colors: ['purple'], spell: 'rope' },
  { id: 'crayons', en: 'crayons',      zh: '蜡笔',     price: 7,  cost: 50,  colors: [],         spell: 'crayons', plural: true },
  { id: 'train',   en: 'toy train',    zh: '玩具火车', price: 11, cost: 60,  colors: ['green'],  spell: 'train' },
  { id: 'plane',   en: 'toy plane',    zh: '玩具飞机', price: 11, cost: 70,  colors: ['orange'], spell: 'plane' },
  { id: 'top',     en: 'spinning top', zh: '陀螺',     price: 8,  cost: 80,  colors: ['orange'], spell: 'top' },
  { id: 'bubbles', en: 'bubble wand',  zh: '泡泡棒',   price: 8,  cost: 90,  colors: ['blue'],   spell: 'bubbles' },
  { id: 'skate',   en: 'skateboard',   zh: '滑板',     price: 13, cost: 100, colors: ['black'],  spell: 'skateboard' },
  { id: 'guitar',  en: 'guitar',       zh: '吉他',     price: 13, cost: 110, colors: ['brown'],  spell: 'guitar' },
  { id: 'rocket',  en: 'rocket',       zh: '火箭',     price: 14, cost: 125, colors: ['white', 'red'], spell: 'rocket' },
  { id: 'unicorn', en: 'unicorn',      zh: '独角兽',   price: 15, cost: 150, colors: ['white'],  spell: 'unicorn' },
];
const TOY = Object.fromEntries(TOYS.map(t => [t.id, t]));
const START_TOYS = ['ball', 'teddy', 'car', 'kite'];

/* "It can ..." — what the toy can do. Lists are generous so any sensible toy is accepted. */
const CAN = {
  fly:            { zh: '飞',         toys: ['kite', 'plane', 'rocket'] },
  roll:           { zh: '滚动',       toys: ['ball', 'car', 'train', 'skate'] },
  bounce:         { zh: '弹起来',     toys: ['ball'] },
  spin:           { zh: '旋转',       toys: ['top', 'ball'] },
  float:          { zh: '浮在水上',   toys: ['duck', 'ball'] },
  roar:           { zh: '吼叫',       toys: ['dino'] },
  talk:           { zh: '说话',       toys: ['robot'] },
  beep:           { zh: '发出嘀嘀声', toys: ['car', 'robot'] },
  'go fast':      { zh: '跑得很快',   toys: ['car', 'plane', 'rocket', 'skate', 'train'] },
  'go to space':  { zh: '飞上太空',   toys: ['rocket'] },
  'make music':   { zh: '发出音乐',   toys: ['drum', 'guitar'] },
  'go on a track':{ zh: '在轨道上跑', toys: ['train'] },
};
const SIMPLE_CAN = ['fly', 'roll', 'bounce', 'spin', 'float', 'roar', 'talk', 'beep'];

/* "I can ___ it" — what a child can do with the toy. {V} = the verb word. */
const USE = {
  hug:     { V: 'hug',   r: '{V}',                s: '{V} it',               zr: '抱',         zs: '{p}可以抱它。',       toys: ['teddy', 'unicorn', 'doll'] },
  kick:    { V: 'kick',  r: '{V}',                s: '{V} it',               zr: '踢',         zs: '{p}可以踢它。',       toys: ['ball'] },
  throw:   { V: 'throw', r: '{V}',                s: '{V} it',               zr: '扔',         zs: '{p}可以扔它。',       toys: ['ball'] },
  ride:    { V: 'ride',  r: '{V}',                s: '{V} it',               zr: '骑',         zs: '{p}可以骑它。',       toys: ['skate'] },
  build:   { V: 'build', r: '{V} with',           s: '{V} with it',          zr: '用来搭建',   zs: '{p}可以用它搭东西。', toys: ['blocks'] },
  draw:    { V: 'draw',  r: '{V} with',           s: '{V} with it',          zr: '用来画画',   zs: '{p}可以用它画画。',   toys: ['crayons'] },
  play:    { V: 'play',  r: '{V} music with',     s: '{V} music with it',    zr: '用来演奏音乐', zs: '{p}可以用它演奏音乐。', toys: ['drum', 'guitar'] },
  jump:    { V: 'jump',  r: '{V} with',           s: '{V} with it',          zr: '用来跳',     zs: '{p}可以用它跳。',     toys: ['rope'] },
  bubbles: { V: 'blow',  r: '{V} bubbles with',   s: '{V} bubbles with it',  zr: '用来吹泡泡', zs: '{p}可以用它吹泡泡。', toys: ['bubbles'] },
  dress:   { V: 'dress', r: '{V} up',             s: '{V} it up',            zr: '打扮',       zs: '{p}可以给它穿衣服。', toys: ['doll'] },
  fly:     { V: 'fly',   r: '{V}',                s: '{V} it',               zr: '放飞',       zs: '{p}可以放飞它。',     toys: ['kite', 'plane'] },
};

/* "It is ..." — describing words (adjectives). */
const ADJ = {
  soft:      { zh: '软软的',     toys: ['teddy', 'unicorn', 'doll', 'duck'] },
  fluffy:    { zh: '毛茸茸的',   toys: ['teddy', 'unicorn'] },
  hard:      { zh: '硬硬的',     toys: ['blocks', 'robot', 'car', 'train', 'skate', 'guitar', 'rocket', 'plane', 'top', 'drum'] },
  big:       { zh: '大大的',     toys: ['dino', 'guitar', 'skate'] },
  small:     { zh: '小小的',     toys: ['duck', 'car', 'top', 'crayons'] },
  fast:      { zh: '很快的',     toys: ['car', 'plane', 'rocket', 'skate', 'train'] },
  loud:      { zh: '很响的',     toys: ['drum', 'guitar', 'dino'] },
  long:      { zh: '长长的',     toys: ['rope', 'train'] },
  round:     { zh: '圆圆的',     toys: ['ball', 'drum', 'top'] },
  light:     { zh: '轻轻的',     toys: ['kite', 'ball', 'bubbles'] },
  cute:      { zh: '可爱的',     toys: ['teddy', 'unicorn', 'duck', 'doll'] },
  scary:     { zh: '吓人的',     toys: ['dino'] },
  shiny:     { zh: '闪亮的',     toys: ['robot', 'rocket'] },
  colourful: { zh: '五颜六色的', toys: ['blocks', 'crayons', 'unicorn'] },
  pretty:    { zh: '漂亮的',     toys: ['doll', 'unicorn'] },
  magic:     { zh: '神奇的',     toys: ['unicorn'] },
  wooden:    { zh: '木头做的',   toys: ['guitar', 'blocks'] },
};

const COLORS = { red: '红色', blue: '蓝色', yellow: '黄色', green: '绿色', pink: '粉色', brown: '棕色', purple: '紫色', orange: '橙色', white: '白色', black: '黑色', grey: '灰色' };
const ANIMALS = ['teddy', 'duck', 'dino', 'unicorn'];
const PLACE = {
  bath:        { pre: 'the ', word: 'bath',      zh: '洗澡时',   toys: ['duck'] },
  park:        { pre: 'the ', word: 'park',      zh: '在公园',   toys: ['ball', 'kite', 'skate', 'rope', 'bubbles'] },
  beach:       { pre: 'the ', word: 'beach',     zh: '在海滩',   toys: ['ball', 'kite', 'bubbles'] },
  bedtime:     { pre: '',     word: 'bedtime',   zh: '睡觉时',   toys: ['teddy', 'unicorn'] },
  'art class': { pre: '',     word: 'art class', zh: '美术课上', toys: ['crayons'] },
};

/* Customers */
const WHO = {
  kid: [
    { en: 'I want', zh: '我想要', p: 'I', pzh: '我' },
    { en: 'I would like', zh: '我想要', p: 'I', pzh: '我' },
  ],
  adult: [
    { en: 'My son wants', zh: '我儿子想要', p: 'he', pzh: '他' },
    { en: 'My daughter wants', zh: '我女儿想要', p: 'she', pzh: '她' },
    { en: 'My little boy wants', zh: '我的小儿子想要', p: 'he', pzh: '他' },
    { en: 'My little girl wants', zh: '我的小女儿想要', p: 'she', pzh: '她' },
  ],
  grand: [
    { en: 'My grandson wants', zh: '我孙子想要', p: 'he', pzh: '他' },
    { en: 'My granddaughter wants', zh: '我孙女想要', p: 'she', pzh: '她' },
  ],
};
const NAMES = {
  kid:   { g: ['Mia', 'Lily', 'Zoe', 'Ella', 'Ivy', 'Anna', 'Mei', 'Aisha', 'Sofia', 'Nur'], b: ['Leo', 'Tom', 'Ben', 'Max', 'Sam', 'Jack', 'Ryan', 'Wei', 'Raj', 'Kai', 'Adam'] },
  adult: { g: ['Mrs Lee', 'Ms Wong', 'Mrs Kumar', 'Ms Green', 'Mrs Smith', 'Ms Tan'], b: ['Mr Tan', 'Mr Brown', 'Mr Ali', 'Mr Chen', 'Mr Lim', 'Mr Singh'] },
  grand: { g: ['Grandma Rose', 'Grandma Mei', 'Grandma Siti'], b: ['Grandpa Joe', 'Grandpa Ken', 'Grandpa Ahmad'] },
};
const SKINS = ['#ffdbac', '#fcd9b6', '#f1c27d', '#e0ac69', '#c68642', '#8d5524'];
const HAIRS = ['#2b1d14', '#1f1f1f', '#5b3a1e', '#7c4a1e', '#d4a017', '#a0522d'];
const GREY_HAIRS = ['#d1d5db', '#e5e7eb', '#cbd5e1'];
const SHIRTS = ['#ff6b6b', '#4dabf7', '#69db7c', '#ffd43b', '#da77f2', '#ff922b', '#38d9a9', '#f783ac', '#748ffc', '#20c997'];

const GREET = [
  { en: 'Hello!', zh: '你好！' }, { en: 'Hi!', zh: '嗨！' }, { en: 'Good morning!', zh: '早上好！' },
  { en: 'Excuse me.', zh: '打扰一下。' }, { en: 'Hi there!', zh: '你好呀！' },
];
const ENDING = [
  { en: '', zh: '' }, { en: '', zh: '' }, { en: 'Can you help me?', zh: '你能帮我吗？' },
  { en: 'Please help me.', zh: '请帮帮我。' }, { en: 'Thank you!', zh: '谢谢！' },
];
const HAPPY_LINES = [
  { en: 'Yes! That is perfect! Thank you!', zh: '对！太完美了！谢谢！' },
  { en: 'Wow! I love it! Thank you!', zh: '哇！我很喜欢！谢谢！' },
  { en: 'Great! This is just right!', zh: '太好了！这个正合适！' },
  { en: 'Yay! Thank you very much!', zh: '耶！非常感谢！' },
];
const NO_LINES = [
  { en: 'Hmm, no thanks.', zh: '嗯，不用了。' },
  { en: 'Oh, that is not right.', zh: '哦，不对。' },
  { en: 'Sorry, I don’t want that.', zh: '对不起，我不要那个。' },
];

/* Shop items */
const UPGRADES = [
  { id: 'register', icon: '🧾', en: 'Cash Register', zh: '收银机', max: 3, cost: [30, 60, 100], desc: '+2 coins for every sale', descZh: '每卖出一个玩具多得2个金币' },
  { id: 'chairs',   icon: '🪑', en: 'Comfy Chairs',  zh: '舒服的椅子', max: 3, cost: [25, 50, 80], desc: 'Customers wait 10 seconds longer', descZh: '顾客可以多等10秒' },
  { id: 'tipjar',   icon: '🫙', en: 'Tip Jar',       zh: '小费罐', max: 3, cost: [35, 70, 110], desc: 'Happy customers sometimes give tips', descZh: '开心的顾客有时会给小费' },
  { id: 'hat',      icon: '🎩', en: 'Word Wizard Hat', zh: '单词魔法帽', max: 3, cost: [40, 80, 120], desc: '+1 coin for every right answer in word games', descZh: '单词游戏每答对一题多得1个金币' },
  { id: 'cat',      icon: '🐱', en: 'Shop Cat',      zh: '店猫', max: 1, cost: [60], desc: '+10 coins at the start of every day', descZh: '每天开始时多得10个金币' },
  { id: 'sign',     icon: '🪧', en: 'Big Shop Sign', zh: '大招牌', max: 1, cost: [90], desc: 'Day bonus coins x2', descZh: '每日奖励金币翻倍' },
];
const DECORS = [
  { id: 'balloons', icon: '🎈', en: 'Balloons',     zh: '气球',   cost: 20 },
  { id: 'plant',    icon: '🪴', en: 'Plant',        zh: '盆栽',   cost: 25 },
  { id: 'lamp',     icon: '💡', en: 'Lamp',         zh: '吊灯',   cost: 30 },
  { id: 'poster',   icon: '🖼️', en: 'Poster',       zh: '海报',   cost: 35 },
  { id: 'lights',   icon: '✨', en: 'Fairy Lights', zh: '彩灯',   cost: 45 },
  { id: 'fishtank', icon: '🐠', en: 'Fish Tank',    zh: '鱼缸',   cost: 60 },
];
const POWERUPS = [
  { id: 'hint',      icon: '💡', en: 'Hint',        zh: '提示',     cost: 8,  desc: 'Hide some wrong toys', descZh: '隐藏一些错误的玩具' },
  { id: 'translate', icon: '译', en: 'Translate',   zh: '翻译',     cost: 5,  desc: 'Show the customer’s words in Chinese', descZh: '把顾客的话翻译成中文' },
  { id: 'freeze',    icon: '❄️', en: 'Freeze Time', zh: '冻结时间', cost: 6,  desc: 'Stop the timer for one customer', descZh: '让一位顾客的计时停止' },
  { id: 'double',    icon: '✨', en: 'Double Coins', zh: '双倍金币', cost: 12, desc: 'Get double coins for the next sale', descZh: '下一次卖出得双倍金币' },
];
