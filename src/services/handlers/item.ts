import { useCharacterStore, useMapStore, useStateStore, useWindowStore } from "@/stores";
import { createOption } from "@/services/utils";

export const getItemHandler = (): Record<string, Function> => {
  const characterStore = useCharacterStore();
  const mapStore = useMapStore();
  const windowStore = useWindowStore();
  return {
    //------获取物品-----
    // 获取钥匙
    55: (blockPosition: Position) => {
      characterStore.changeInventory("yellowKey", 1);
      mapStore.changeMapBlock(blockPosition, 5);
      windowStore.showMessage("获得黄钥匙");
      return true;
    },
    56: (blockPosition: Position) => {
      characterStore.changeInventory("blueKey", 1);
      mapStore.changeMapBlock(blockPosition, 5);
      windowStore.showMessage("获得蓝钥匙");
      return true;
    },
    54: (blockPosition: Position) => {
      characterStore.changeInventory("redKey", 1);
      mapStore.changeMapBlock(blockPosition, 5);
      windowStore.showMessage("获得红钥匙");
      return true;
    },
    // 获取宝石
    52: (blockPosition: Position) => {
      characterStore.changeAttribute("defence", 3);
      mapStore.changeMapBlock(blockPosition, 5);
      windowStore.showMessage("获得蓝宝石，防御力提升3点");
      return true;
    },
    53: (blockPosition: Position) => {
      characterStore.changeAttribute("attack", 3);
      mapStore.changeMapBlock(blockPosition, 5);
      windowStore.showMessage("获得红宝石，攻击力提升3点");
      return true;
    },
    // 获取血瓶
    57: (blockPosition: Position) => {
      characterStore.changeAttribute("hp", 200);
      mapStore.changeMapBlock(blockPosition, 5);
      windowStore.showMessage("获得小血瓶,生命值提升200点");
      return true;
    },
    58: (blockPosition: Position) => {
      characterStore.changeAttribute("hp", 500);
      mapStore.changeMapBlock(blockPosition, 5);
      windowStore.showMessage("获得大血瓶,生命值提升500点");
      return true;
    },
    71: (blockPosition: Position) => {
      characterStore.changeAttribute("hp", characterStore.attributes.hp);
      mapStore.changeMapBlock(blockPosition, 5);
      windowStore.showMessage("获得圣水,生命值翻倍");
      return true;
    },
    // 获取特殊道具
    59: (blockPosition: Position) => {
      characterStore.changeInventory("beastiary", 1);
      mapStore.changeMapBlock(blockPosition, 5);
      windowStore.showMessage("获得怪物图鉴");
      return true;
    },
    60: (blockPosition: Position) => {
      characterStore.changeAttribute("attack", 15);
      mapStore.changeMapBlock(blockPosition, 5);
      windowStore.showMessage("获得铁剑，攻击力提高15点");
      return true;
    },
    67: (blockPosition: Position) => {
      characterStore.changeAttribute("attack", 40);
      mapStore.changeMapBlock(blockPosition, 5);
      windowStore.showMessage("获得钢剑，攻击力提升40点");
      return true;
    },
    72: (blockPosition: Position) => {
      characterStore.changeAttribute("attack", 100);
      mapStore.changeMapBlock(blockPosition, 5);
      windowStore.showMessage("获得圣天剑，攻击力提升100点");
      return true;
    },
    62: (blockPosition: Position) => {
      characterStore.changeAttribute("defence", 20);
      mapStore.changeMapBlock(blockPosition, 5);
      windowStore.showMessage("获得铁盾，防御力提升20点");
      return true;
    },
    68: (blockPosition: Position) => {
      characterStore.changeAttribute("defence", 45);
      mapStore.changeMapBlock(blockPosition, 5);
      windowStore.showMessage("获得钢盾，防御力提升45点");
      return true;
    },
    73: (blockPosition: Position) => {
      characterStore.changeAttribute("defence", 120);
      mapStore.changeMapBlock(blockPosition, 5);
      windowStore.showMessage("获得圣天盾，防御力提升120点");
      return true;
    },
    61: (blockPosition: Position) => {
      characterStore.changeInventory("yellowKey", 1);
      characterStore.changeInventory("blueKey", 1);
      characterStore.changeInventory("redKey", 1);
      mapStore.changeMapBlock(blockPosition, 5);
      windowStore.showMessage("打开宝箱，获得三种钥匙");
    },
    65: (blockPosition: Position) => {
      characterStore.changeInventory("cross", 1);
      mapStore.changeMapBlock(blockPosition, 5);
      windowStore.showMessage("找到十字架，交给精灵仙子会有奖励吗？");
      return true;
    },
    69: (blockPosition: Position) => {
      characterStore.changeInventory("picker", 1);
      mapStore.changeMapBlock(blockPosition, 5);
      windowStore.showMessage("获得十字镐，小偷也许知道些什么");
      return true;
    },
    63: (blockPosition: Position) => {
      characterStore.changeInventory("gold", 300);
      mapStore.changeMapBlock(blockPosition, 5);
      windowStore.showMessage("获得幸运金币，价值300");
      return true;
    },
    64: (blockPosition: Position) => {
      characterStore.levelUp(1);
      mapStore.changeMapBlock(blockPosition, 5);
      windowStore.showMessage("获得小飞羽，等级提升1级");
      return true;
    },
    70: (blockPosition: Position) => {
      characterStore.levelUp(3);
      mapStore.changeMapBlock(blockPosition, 5);
      windowStore.showMessage("获得速升药水，等级提升3级");
      return true;
    },
    66: (blockPosition: Position) => {
      characterStore.changeInventory("aircraft", 1);
      mapStore.changeMapBlock(blockPosition, 5);
      windowStore.showMessage("获得飞行器");
      return true;
    },
  };
};
