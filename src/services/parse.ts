import { useCharacterStore, useMapStore, useStateStore, useWindowStore } from "@/stores";
import { toRaw } from "vue";
import { State, Action } from "@/types/constant";
import { positionTrans } from "./utils";
import { getMainHandler } from "@/services/handlers";

let mainHandler: ReturnType<typeof getMainHandler> | null = null;

const getMainHandlerSafe = () => {
  if (!mainHandler) mainHandler = getMainHandler();
  return mainHandler;
};

function getNextBlockPosition(position: Position, action: Action): Position {
  const characterStore = useCharacterStore();
  // 移动后的方块位置（对应一维数组地图）
  let nextBlockPosition: Position;
  let currentPosition: Position = JSON.parse(JSON.stringify(toRaw(characterStore.currentPosition)));
  switch (action) {
    case Action.UP:
      currentPosition.y--;
      break;
    case Action.DOWN:
      currentPosition.y++;
      break;
    case Action.LEFT:
      currentPosition.x--;
      break;
    case Action.RIGHT:
      currentPosition.x++;
      break;
  }
  nextBlockPosition = currentPosition;
  return nextBlockPosition;
}

function moveCheck(position: Position, action: Action): boolean {
  const mapStore = useMapStore();

  const nextBlockPosition = getNextBlockPosition(position, action);
  const nextBlockId = mapStore.currentMap[positionTrans(nextBlockPosition) as number];

  // 假设移动后的位置超出界面
  if (
    nextBlockPosition.x < 0 ||
    nextBlockPosition.x > 10 ||
    nextBlockPosition.y < 0 ||
    nextBlockPosition.y > 10
  ) {
    return false;
  }
  // 使用对象替代switch优化性能
  return getMainHandlerSafe()(nextBlockPosition, nextBlockId);
}

export function parseAction(action: Action, state: State): void {
  const characterStore = useCharacterStore();
  const windowStore = useWindowStore();
  const mapStore = useMapStore();
  switch (state) {
    case State.MOVE:
      if (moveCheck(characterStore.currentPosition, action)) {
        characterStore.move(action);
      }
      break;
    case State.DIALOG:
      if (action === Action.ACK) {
        windowStore.dialogWindow.typingFlag
          ? windowStore.setDialogTypingFlag(false)
          : windowStore.closeDialog();
      }
      break;
    case State.SHOP:
      if (action === Action.UP) {
        windowStore.changeShopSelect(-1);
      } else if (action === Action.DOWN) {
        windowStore.changeShopSelect(1);
      } else if (action === Action.ACK) {
        const select = windowStore.shopWindow.select;
        windowStore.shopWindow.options[select].implementation();
      }
      break;
    case State.BATTLE:
      break;
    case State.READ:
      windowStore.closeBeastiary();
      break;
    case State.FLY:
      if (action === Action.UP) {
        windowStore.changeAircraftFloor(1);
      } else if (action === Action.DOWN) {
        windowStore.changeAircraftFloor(-1);
      } else if (action === Action.ACK) {
        mapStore.loadMap(windowStore.aircraftWindow.floor, "fly");
        characterStore.loadHero(windowStore.aircraftWindow.floor, "fly");
        windowStore.closeAircraft();
      }
  }
}
