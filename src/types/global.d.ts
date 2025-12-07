type Position = { x: number; y: number };
type Monster = {
  ID: number;
  NA: string;
  HP: number;
  AT: number;
  DE: number;
  GO: number;
  EX: number;
};
type Option = { text: string; implementation: Function };

type Attributes = {
  hp: number;
  attack: number;
  defence: number;
  level: number;
  experience: number;
};
type Inventory = {
  gold: number;
  yellowKey: number;
  blueKey: number;
  redKey: number;
  beastiary: number;
  aircraft: number;
  cross: number;
  picker: number;
};
type DialogStatuses = {
  blueMan15L: number; //0未兑换,1已兑换
  redMan15L: number; //0未兑换,1已兑换
  demon16L: number; //红恶魔对话
  fairy: number; //精灵谈话状态
  thief: number; //小偷谈话状态
  princess: number; //公主谈话状态
};

// windowStore类型
interface beastiaryWindow {
  visiable: boolean;
  floor: number;
  data: Set<Monster>;
}

interface aircraftWindow {
  visiable: boolean;
  floor: number;
}

interface dialogWindow {
  visiable: boolean;
  name: string;
  content: string;
  // true表示正在打印，false表示打印结束或未开始打印
  typingFlag: boolean;
}

interface battleWindow {
  visiable: boolean;
  // -1是未开始， 0是hero回合，1为monster回合
  side: -1 | 0 | 1;
  heroAttr: Attributes;
  monster: Monster;
}

// 导出数据的类型
type GameCharacterData = {
  attributes: Attributes;
  inventory: Inventory;
  currentPosition: Position;
};
type GameMapData = {
  maps: number[][];
  currentMap: number[];
  currentFloor: number;
  unlockedFloor: number;
};
type GameStateData = {
  hasSave: boolean;
  dialogStatuses: DialogStatuses;
};
type GameData = {
  character: GameCharacterData;
  map: GameMapData;
  state: GameStateData;
};
