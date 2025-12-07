export const enum Action {
  UP = "UP",
  DOWN = "DOWN",
  LEFT = "LEFT",
  RIGHT = "RIGHT",
  ACK = "ACK",
  AIRCRAFT = "AIRCRAFT",
  BEASTIARY = "BEASTIARY",
}

export const enum State {
  DIALOG = "DIALOG",
  MOVE = "MOVE",
  SHOP = "SHOP",
  FLY = "FLY",
  READ = "READ",
  BATTLE = "BATTLE",
}
export const ITEM_IDS = new Set([
  52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73,
]);
export const SHOP_IDS = new Set([12, 13, 16, 17, 18]);
export const MONSTER_IDS = new Set([
  19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42,
  43, 44, 45, 46, 47, 48, 49, 50, 51,
]);
export const EVENT_IDS = new Set([3, 4, 7, 8, 9, 10, 11, 14, 15, 78]);
export const BASE_IDS = new Set([1, 2, 5, 6]);

export class ANode {
  // 从上一状态到当前状态的实际代价（游戏中始终为1）
  public g = 0;
  // 从当前状态到目标状态的最佳路径的估计代价
  public h = 0;
  // 总的估计代价
  public f = 0;
  public parent: ANode | null = null;
  public preAction: Action | null = null;

  constructor(public position: Position = { x: 0, y: 0 }) {}
}
