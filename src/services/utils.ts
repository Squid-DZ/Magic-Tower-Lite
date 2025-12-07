import { Action, ANode } from "@/types/constant";

export function createOption(text: string, implementation: Function): Option {
  return { text: text, implementation: implementation };
}
export const getImageUrl = (name: string) => {
  return new URL(`../assets/images/${name}.jpg`, import.meta.url).href;
};

export const positionTrans = (position: number | Position): number | Position => {
  if (typeof position === "number") {
    const x = position % 11;
    const y = Math.floor(position / 11);
    return { x: x, y: y };
  } else {
    return position.y * 11 + position.x;
  }
};

// 一维地图生成二维地图
export const getMapGrid = (map: number[]): number[][] | null => {
  const len = map.length;
  const n = Math.sqrt(len);

  // 检查是否是平方数
  if (n !== Math.floor(n)) {
    return null;
  }

  const mapGrid: number[][] = [];
  for (let i = 0; i < n; i++) {
    mapGrid.push(map.slice(i * n, (i + 1) * n));
  }
  return mapGrid;
};

function positionsEqual(a: Position, b: Position): boolean {
  if (a.x === b.x && a.y === b.y) {
    return true;
  } else {
    return false;
  }
}

function gridDistance(a: Position, b: Position): number {
  // 曼哈顿距离
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

// 寻路算法，到达目标的前一个位置
export function aStar(map: number[], start: Position, end: Position): Action[] {
  // 始末节点
  const startNode = new ANode(start);
  const endNode = new ANode(end);

  // 开放列表（待检查的节点）和关闭列表（已检查的节点）
  const openList: ANode[] = [];
  const closedList = new Set<String>();

  // 从起点开始
  openList.push(startNode);

  // 四个可能的移动方向（玩家只能上下左右）
  const directions = [
    { action: Action.UP, var: [0, -1] },
    { action: Action.DOWN, var: [0, 1] },
    { action: Action.LEFT, var: [-1, 0] },
    { action: Action.RIGHT, var: [1, 0] },
  ];

  // 从起点开始知道探索所有的节点
  while (openList.length > 0) {
    // 按照总体代价排序，从最小代价取出寻路
    openList.sort((a, b) => a.f - b.f);
    const currentNode = openList.shift()!;

    // 将当前节点加入关闭列表
    closedList.add(JSON.stringify(currentNode.position));

    // 成功时循环停止点：如果到达终点，回溯路径
    if (positionsEqual(currentNode.position, endNode.position)) {
      // 暂时不需要路径，输出行动就行
      // const path: Position[] = [];
      const actions: Action[] = [];
      let current: ANode | null = currentNode;
      while (current !== null) {
        // path.push(current.position);
        //初始节点无preAction上一行动,就是为null排除掉
        if (current.preAction) actions.push(current.preAction);
        current = current.parent;
      }
      return actions.reverse(); // 反转路径，从起点到终点
    }

    // 检查所有相邻节点
    for (const item of directions) {
      const newPosition: Position = {
        x: currentNode.position.x + item.var[0],
        y: currentNode.position.y + item.var[1],
      };

      // 检查：新位置是否在网格范围内
      if (newPosition.x < 0 || newPosition.x > 10 || newPosition.y < 0 || newPosition.y > 10) {
        continue;
      }
      // 检查：新位置是否可通过(5是道路),如果是最后一个方块是障碍可以保留路径（移动时在检查）
      if (
        map[positionTrans(newPosition) as number] !== 5 &&
        !positionsEqual(newPosition, endNode.position)
      ) {
        continue;
      }

      // 检查：新位置是否已在关闭列表中
      if (closedList.has(JSON.stringify(newPosition))) {
        continue;
      }

      // 创建新节点
      const newNode = new ANode(newPosition);
      newNode.parent = currentNode;
      newNode.preAction = item.action;

      // 计算g、h、f值
      newNode.g = currentNode.g + 1;
      // 使用曼哈顿距离作为启发式函数
      newNode.h = gridDistance(newNode.position, endNode.position);

      newNode.f = newNode.g + newNode.h;

      // 检查：新节点是否已在开放列表中且有更小的g值
      const existingNode = openList.find((node) => positionsEqual(node.position, newNode.position));
      if (existingNode && newNode.g >= existingNode.g) {
        continue;
      }

      // 将新节点加入开放列表
      openList.push(newNode);
    }
  }
  // 如果没有找到路径，返回空数组
  return [];
}
