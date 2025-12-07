import { defineStore } from "pinia";
import { ref, reactive, toRaw, handleError, computed } from "vue";
import { useStateStore, useCharacterStore, useMapStore } from "@/stores";
import { positionTrans } from "@/services/utils";
import { State, Action } from "@/types/constant";
import { createOption } from "@/services/utils";
import { MONSTER_IDS } from "@/types/constant";
import BeastiaryWindow from "@/components/windows/BeastiaryWindow.vue";

export const useWindowStore = defineStore("window", () => {
  const dialogWindow = reactive<dialogWindow>({
    visiable: false,
    name: "",
    content: "",
    typingFlag: false,
  });

  const messageWindow = reactive({
    visiable: false,
    content: "",
  });

  const shopWindow = reactive({
    visiable: false,
    greeting: "",
    options: [] as Option[],
    select: 0,
  });

  const battleWindow = reactive<battleWindow>({
    visiable: false,
    side: -1,
    heroAttr: { hp: 0, attack: 0, defence: 0, level: 0, experience: 0 },
    monster: { ID: 0, NA: "", HP: 0, AT: 0, DE: 0, GO: 0, EX: 0 },
  });

  const beastiaryWindow = reactive<beastiaryWindow>({
    visiable: false,
    floor: 0,
    data: new Set<Monster>([]),
  });

  const aircraftWindow = reactive<aircraftWindow>({
    visiable: false,
    floor: 0,
  });

  function showDialog(name: string, content: string): void {
    const stateStore = useStateStore();
    stateStore.changeState(State.DIALOG);
    dialogWindow.visiable = true;
    dialogWindow.name = name;
    dialogWindow.content = content;
  }

  function setDialogTypingFlag(flag: boolean): void {
    dialogWindow.typingFlag = flag;
  }

  function closeDialog(): void {
    const stateStore = useStateStore();
    stateStore.changeState(State.MOVE);
    dialogWindow.visiable = false;
  }

  function showMessage(content: string): void {
    messageWindow.visiable = true;
    messageWindow.content = content;
    setTimeout(() => {
      messageWindow.visiable = false;
      messageWindow.content = "";
    }, 1000);
  }

  function showShop(greeting: string, options: Option[]): void {
    const stateStore = useStateStore();
    shopWindow.greeting = greeting;
    shopWindow.options = options;
    // 添加离开选项
    shopWindow.options.push({
      text: "离开",
      implementation: () => {
        closeShop();
      },
    });

    stateStore.changeState(State.SHOP);
    shopWindow.visiable = true;
  }

  function closeShop(): void {
    const stateStore = useStateStore();
    stateStore.changeState(State.MOVE);
    shopWindow.visiable = false;
    shopWindow.greeting = "";
    shopWindow.options = [];
    shopWindow.select = 0;
  }

  function changeShopSelect(diff: number): void {
    if (shopWindow.select > 0 && diff < 0) {
      shopWindow.select += diff;
    }
    if (shopWindow.select < shopWindow.options.length - 1 && diff > 0) {
      shopWindow.select += diff;
    }
  }

  function showBattleWindow(heroAttr: Attributes, monster: Monster): void {
    const stateStore = useStateStore();
    stateStore.changeState(State.BATTLE);
    battleWindow.heroAttr = heroAttr;
    battleWindow.monster = { ...monster };
    const heroDamage = Math.max(heroAttr.attack - monster.DE, 0);
    const monsterDamage = Math.max(monster.AT - heroAttr.defence, 0);
    // 战斗开始
    battleWindow.visiable = true;
    let battleInterval = setInterval(() => {
      if (battleWindow.side === -1 || battleWindow.side === 1) battleWindow.side = 0;
      else battleWindow.side = 1;
      // 勇者先攻击
      if (battleWindow.side === 0) {
        battleWindow.monster.HP -= heroDamage;
        if (battleWindow.monster.HP <= 0) battleWindow.monster.HP = 0;
      } else if (battleWindow.side === 1) {
        battleWindow.heroAttr.hp -= monsterDamage;
      }

      if (battleWindow.monster.HP <= 0) {
        clearInterval(battleInterval);
        showMessage(`战斗胜利！获得${monster.GO}金币，${monster.EX}经验`);
        battleWindow.side = -1;
        setTimeout(() => {
          battleWindow.visiable = false;
          stateStore.changeState(State.MOVE);
        }, 600);
      }
    }, 450);
  }

  function showBeastiaryWindow(): void {
    const mapStore = useMapStore();
    const stateStore = useStateStore();
    stateStore.changeState(State.READ);
    beastiaryWindow.visiable = true;

    if (beastiaryWindow.floor === mapStore.currentFloor)
      // 楼层不变，不用重新加载图鉴
      return;
    else {
      // 楼层变化
      // 清空图鉴
      beastiaryWindow.data.clear();
      // 生成当前地图图鉴
      beastiaryWindow.floor = mapStore.currentFloor;
      mapStore.currentMap.forEach((blockId) => {
        if (MONSTER_IDS.has(blockId)) {
          const monster = mapStore.monsters[`M${blockId}`];
          beastiaryWindow.data.add(monster);
        }
      });
    }
  }
  function closeBeastiary() {
    const stateStore = useStateStore();
    stateStore.changeState(State.MOVE);
    beastiaryWindow.visiable = false;
  }

  function showAircraftWindow(): void {
    const mapStore = useMapStore();
    const stateStore = useStateStore();
    stateStore.changeState(State.FLY);
    aircraftWindow.floor = mapStore.currentFloor;
    aircraftWindow.visiable = true;
  }

  function closeAircraft(): void {
    const stateStore = useStateStore();
    stateStore.changeState(State.MOVE);
    aircraftWindow.visiable = false;
  }
  function changeAircraftFloor(diff: number): void {
    const mapStore = useMapStore();
    if (aircraftWindow.floor > 0 && diff < 0) {
      aircraftWindow.floor += diff;
    }
    if (aircraftWindow.floor < mapStore.unlockedFloor && diff > 0) {
      aircraftWindow.floor += diff;
    }
  }

  return {
    dialogWindow,
    messageWindow,
    shopWindow,
    showDialog,
    closeDialog,
    setDialogTypingFlag,
    showMessage,
    showShop,
    closeShop,
    changeShopSelect,
    battleWindow,
    showBattleWindow,
    beastiaryWindow,
    showBeastiaryWindow,
    closeBeastiary,
    aircraftWindow,
    showAircraftWindow,
    closeAircraft,
    changeAircraftFloor,
  };
});
