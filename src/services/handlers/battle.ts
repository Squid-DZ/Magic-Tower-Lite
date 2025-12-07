import { useCharacterStore, useMapStore, useStateStore, useWindowStore } from "@/stores";
import { createOption, positionTrans } from "@/services/utils";

export const getBattleHandler = (): Record<string, Function> => {
  const mapStore = useMapStore();

  let battleHandler: Record<string | number, Function> = {};

  const handler = (blockPosition: Position): boolean => {
    const positionNum = positionTrans(blockPosition) as number;
    const monsterNum = mapStore.currentMap[positionNum];
    const monster: Monster = mapStore.monsters[`M${monsterNum}`];
    const battleResult = battle(monster);
    if (battleResult === true) {
      mapStore.changeMapBlock(blockPosition, 5);
    }
    return false;
  };

  for (let i = 19; i <= 51; i++) {
    battleHandler[i] = handler;
  }

  // 红魔王方块特殊
  battleHandler["47"] = (blockPosition: Position): boolean => {
    const positionNum = positionTrans(blockPosition) as number;
    const monsterNum = mapStore.currentMap[positionNum];
    const monster: Monster = mapStore.monsters[`M${monsterNum}`];
    const stateStore = useStateStore();
    const windowStore = useWindowStore();
    if (stateStore.dialogStatuses.demon16L === 0) {
      windowStore.showDialog("红魔王", "没有人可以击垮我，使出你的全力吧！");
      stateStore.changeDialogStatus("demon16L", 1);
    } else if (stateStore.dialogStatuses.demon16L === 1 && checkCanBattle(monster)) {
      battle(monster);
      mapStore.changeMapBlock(blockPosition, 5);
    }
    return false;
  };
  return battleHandler;
};

function battle(monster: Monster): boolean {
  // 战斗过程，可以战胜返回true否则false
  const windowStore = useWindowStore();
  const characterStore = useCharacterStore();
  if (checkCanBattle(monster)) {
    windowStore.showBattleWindow(characterStore.attributes, monster);
    // 获得战利品
    characterStore.changeAttribute("experience", monster.EX);
    characterStore.changeInventory("gold", monster.GO);
    return true;
  } else {
    return false;
  }
}

function checkCanBattle(monster: Monster): boolean {
  const characterStore = useCharacterStore();
  const damage: number = damageCalculate(monster);
  if (damage >= characterStore.attributes.hp) {
    return false;
  } else {
    return true;
  }
}

function damageCalculate(monster: Monster): number {
  // 承受伤害计算
  const characterStore = useCharacterStore();
  const damagePer: number = characterStore.attributes.attack - monster.DE;
  if (damagePer <= 0) {
    return 9999999999;
  }
  const reqAttackCount: number = Math.ceil(monster.HP / damagePer);
  let injurePer: number = monster.AT - characterStore.attributes.defence;
  if (injurePer < 0) {
    injurePer = 0;
  }
  return injurePer * (reqAttackCount - 1);
}
