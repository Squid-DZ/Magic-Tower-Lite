import { useCharacterStore, useMapStore, useStateStore, useWindowStore } from "@/stores";
import { createOption } from "@/services/utils";

export const getEventHandler = (): Record<string, Function> => {
  const characterStore = useCharacterStore();
  const mapStore = useMapStore();
  return {
    // -------黄蓝红门、铁门和绿门（绿门为事件解锁）-------
    3: (blockPosition: Position) => {
      if (characterStore.inventory.yellowKey > 0) {
        // 更改钥匙数量
        characterStore.changeInventory("yellowKey", -1);
        // 更改地图块为道路
        mapStore.changeMapBlock(blockPosition, 5);
      }
      return false;
    },
    8: (blockPosition: Position) => {
      if (characterStore.inventory.blueKey > 0) {
        // 更改钥匙数量
        characterStore.changeInventory("blueKey", -1);
        // 更改地图块为道路
        mapStore.changeMapBlock(blockPosition, 5);
      }
      return false;
    },
    7: (blockPosition: Position) => {
      if (characterStore.inventory.redKey > 0) {
        // 更改钥匙数量
        characterStore.changeInventory("redKey", -1);
        // 更改地图块为道路
        mapStore.changeMapBlock(blockPosition, 5);
      }
      return false;
    },
    10: (blockPosition: Position) => {
      // 铁门更改地图块为道路
      mapStore.changeMapBlock(blockPosition, 5);
      return false;
    },
    9: () => false,
    // -------上下楼------
    4: (blockPosition: Position) => {
      // 加载地图后修改了currenFloor
      mapStore.loadMap(mapStore.currentFloor, "up");
      characterStore.loadHero(mapStore.currentFloor, "up");
      return false;
    },
    78: (blockPosition: Position) => {
      mapStore.loadMap(mapStore.currentFloor, "down");
      characterStore.loadHero(mapStore.currentFloor, "down");
      return false;
    },
    // ----------对话------------
    11: (blockPosition: Position) => {
      thiefDialog();
      return false;
    },
    // 精灵对话
    14: (blockPosition: Position) => {
      fairyDialog();
      return false;
    },
    15: (blockPosition: Position) => {
      princessDialog();
      return false;
    },
  };
};

function fairyDialog(): void {
  const characterStore = useCharacterStore();
  const windowStore = useWindowStore();
  const stateStore = useStateStore();
  const fairyDialog = stateStore.dialogStatuses.fairy;
  if (fairyDialog === 0) {
    windowStore.showDialog(
      "精灵仙子",
      "勇士,你终于醒了。帮我找到十字架，我可以让你变得更强。" +
        "公主被关在高塔深处，收集装备救出她吧。这里是一些钥匙，带着会有用的。"
    );
    characterStore.changeInventory("yellowKey", 1);
    characterStore.changeInventory("blueKey", 1);
    characterStore.changeInventory("redKey", 1);
    stateStore.changeDialogStatus("fairy", 1);
  } else if (fairyDialog === 1 && characterStore.inventory.cross === 0) {
    windowStore.showDialog("精灵仙子", "请帮我找到十字架。谢谢你，勇士。");
  } else if (fairyDialog === 1 && characterStore.inventory.cross === 1) {
    windowStore.showDialog(
      "精灵仙子",
      "谢谢你的帮助，我得以恢复力量了，我把力量传给你，快去救出公主吧！"
    );
    characterStore.changeAttribute("hp", 500 + 100 * characterStore.attributes.level);
    characterStore.changeAttribute("attack", 50 + 10 * characterStore.attributes.level);
    characterStore.changeAttribute("defence", 50 + 10 * characterStore.attributes.level);
    stateStore.changeDialogStatus("fairy", 2);
    characterStore.changeInventory("cross", -1);
  } else if (fairyDialog === 2) {
    windowStore.showDialog("精灵仙子", "加油，我看好你哦！");
  }
}

function thiefDialog(): void {
  const characterStore = useCharacterStore();
  const windowStore = useWindowStore();
  const stateStore = useStateStore();
  const mapStore = useMapStore();
  const thiefDialog = stateStore.dialogStatuses.thief;
  if (thiefDialog === 0) {
    windowStore.showDialog(
      "小偷",
      "谢谢你救了我，我去帮你把2楼的门打开。如果找到十字镐的话,我能撬开18层的暗门"
    );
    mapStore.changeMapBlock({ x: 1, y: 6 }, 5, 2);
    stateStore.changeDialogStatus("thief", 1);
  } else if (thiefDialog === 1 && characterStore.inventory.picker === 0) {
    windowStore.showDialog("小偷", "帮我找到十字镐,我可以帮你撬开18层的暗门");
  } else if (thiefDialog === 1 && characterStore.inventory.picker === 1) {
    windowStore.showDialog("小偷", "你找到它了！我去撬开暗门,祝你好运,勇士");
    characterStore.changeInventory("picker", -1);
    mapStore.changeMapBlock({ x: 5, y: 5 }, 15, 18);
    mapStore.changeMapBlock({ x: 5, y: 6 }, 7, 18);
    mapStore.changeMapBlock({ x: 5, y: 7 }, 7, 18);
    mapStore.changeMapBlock({ x: 5, y: 0 }, 5, 4);
  }
}
function princessDialog(): void {
  const windowStore = useWindowStore();
  const stateStore = useStateStore();
  const mapStore = useMapStore();
  const princessDialog = stateStore.dialogStatuses.princess;
  if (princessDialog === 0) {
    windowStore.showDialog(
      "公主",
      "勇士，谢谢你救了我。角落有一条密道可以登塔，请击败魔王还王国一个和平吧!"
    );
    mapStore.changeMapBlock({ x: 10, y: 10 }, 4);
    stateStore.changeDialogStatus("princess", 1);
  } else if (princessDialog === 1) {
    windowStore.showDialog("公主", "加油，我等你回来~");
  }
}
