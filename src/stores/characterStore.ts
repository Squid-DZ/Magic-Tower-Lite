import { defineStore } from "pinia";
import { ref, reactive, toRaw } from "vue";
import { useMapStore } from "@/stores";
import { positionTrans } from "@/services/utils";
import { State, Action } from "@/types/constant";
import gameData from "@/assets/gameData/gameData1.json";

export const useCharacterStore = defineStore("character", () => {
  const attributes = reactive<Attributes>({
    hp: 1000,
    attack: 10,
    defence: 10,
    level: 1,
    experience: 0,
  });
  const inventory = reactive({
    gold: 0,
    yellowKey: 0,
    blueKey: 0,
    redKey: 0,
    beastiary: 0,
    aircraft: 0,
    cross: 0,
    picker: 0,
  });
  const heroPositions = reactive<Position[][]>([
    // [{下行楼梯（上楼后}，{上行楼梯（下楼后}]
    [
      { y: 10, x: 5 },
      { y: 1, x: 5 },
    ],
    [
      { y: 9, x: 5 },
      { y: 0, x: 1 },
    ],
    [
      { y: 1, x: 0 },
      { y: 9, x: 0 },
    ],
    [
      { y: 10, x: 1 },
      { y: 9, x: 10 },
    ],
    [
      { y: 9, x: 10 },
      { y: 9, x: 0 },
    ],
    [
      { y: 9, x: 0 },
      { y: 9, x: 9 },
    ],
    [
      { y: 9, x: 9 },
      { y: 9, x: 4 },
    ],
    [
      { y: 10, x: 5 },
      { y: 0, x: 1 },
    ],
    [
      { y: 1, x: 0 },
      { y: 4, x: 7 },
    ],
    [
      { y: 3, x: 6 },
      { y: 7, x: 6 },
    ],
    [
      { y: 6, x: 4 },
      { y: 9, x: 0 },
    ],
    [
      { y: 10, x: 1 },
      { y: 10, x: 9 },
    ],
    [
      { y: 10, x: 9 },
      { y: 10, x: 1 },
    ],
    [
      { y: 10, x: 1 },
      { y: 10, x: 4 },
    ],
    [
      { y: 9, x: 5 },
      { y: 0, x: 5 },
    ],
    [
      { y: 0, x: 3 },
      { y: 0, x: 7 },
    ],
    [
      { y: 0, x: 5 },
      { y: 6, x: 5 },
    ],
    [
      { y: 8, x: 5 },
      { y: 10, x: 1 },
    ],
    [
      { y: 10, x: 1 },
      { y: 10, x: 9 },
    ],
    [
      { y: 10, x: 9 },
      { y: 4, x: 5 },
    ],
    [
      { y: 4, x: 5 },
      { y: 6, x: 5 },
    ],
    [{ y: 6, x: 5 }],
  ]);

  const currentPosition = ref<Position>({ ...toRaw(heroPositions[0][0]) });

  //  方法
  function reset(): void {
    Object.assign(attributes, gameData.character.attributes);
    Object.assign(inventory, gameData.character.inventory);
    Object.assign(heroPositions, gameData.character.heroPositions);
    currentPosition.value = { ...gameData.character.currentPosition };
  }

  function changeAttribute(attr: keyof Attributes, diff: number): void {
    attributes[attr as keyof typeof attributes] += diff;
  }
  function changeInventory(item: keyof typeof inventory, diff: number): void {
    inventory[item as keyof typeof inventory] += diff;
  }

  function levelUp(level: number): void {
    attributes.level += level;
    attributes.hp += 500 * level;
    attributes.attack += 8 * level;
    attributes.defence += 8 * level;
  }

  function loadHero(floorNum: number, state: "up" | "down" | "fly" | "default"): void {
    if (state === "up" || state === "fly") {
      currentPosition.value = { ...heroPositions[floorNum][0] };
    } else if (state === "down") {
      currentPosition.value = { ...heroPositions[floorNum][1] };
    } else if (state === "default") {
      return;
    }
  }

  function move(action: Action): void {
    switch (action) {
      case Action.UP:
        currentPosition.value.y--;
        break;
      case Action.DOWN:
        currentPosition.value.y++;
        break;
      case Action.LEFT:
        currentPosition.value.x--;
        break;
      case Action.RIGHT:
        currentPosition.value.x++;
        break;
    }
  }

  const exportData = (): GameCharacterData => {
    return {
      attributes: toRaw(attributes),
      inventory: toRaw(inventory),
      currentPosition: toRaw(currentPosition.value),
    };
  };
  const setCharacter = (gameCharacterData: GameCharacterData): boolean => {
    Object.assign(attributes, gameCharacterData.attributes);
    Object.assign(inventory, gameCharacterData.inventory);
    currentPosition.value = gameCharacterData.currentPosition;
    return true;
  };

  return {
    heroPositions,
    reset,
    attributes,
    inventory,
    changeAttribute,
    changeInventory,
    currentPosition,
    loadHero,
    move,
    levelUp,
    exportData,
    setCharacter,
  };
});
