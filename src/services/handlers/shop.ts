import { useCharacterStore, useMapStore, useStateStore, useWindowStore } from "@/stores";
import { createOption } from "@/services/utils";

export const getShopHandler = (): Record<string, Function> => {
  return {
    16: (blockPosition: Position) => {
      showMonsterShop();
      return false;
    },
    17: (blockPosition: Position) => {
      showMonsterShop();
      return false;
    },
    18: (blockPosition: Position) => {
      showMonsterShop();
      return false;
    },
    // 蓝衣商人（蓝衣老人）
    12: (blockPosition: Position) => {
      showBlueOldMan();
      return false;
    },
    // 红衣商人
    13: (blockPosition: Position) => {
      showRedOldmMan();
      return false;
    },
  };
};

function showMonsterShop(): void {
  const mapStore = useMapStore();
  const windowStore = useWindowStore();
  const characterStore = useCharacterStore();
  let text: string;
  let option1: Option, option2: Option, option3: Option;
  const floor = mapStore.currentFloor;

  if (floor === 3) {
    text = "欢迎光临3楼怪兽商店,给我25金币可以给你提升属性";
    option1 = createOption("生命值提升800", (blockPosition: Position) => {
      if (characterStore.inventory.gold >= 25) {
        characterStore.changeAttribute("hp", 800);
        characterStore.changeInventory("gold", -25);
      }
    });
    option2 = createOption("攻击力提升3点", (blockPosition: Position) => {
      if (characterStore.inventory.gold >= 25) {
        characterStore.changeAttribute("attack", 3);
        characterStore.changeInventory("gold", -25);
      }
    });
    option3 = createOption("防御力提升4点", (blockPosition: Position) => {
      if (characterStore.inventory.gold >= 25) {
        characterStore.changeAttribute("defence", 4);
        characterStore.changeInventory("gold", -25);
      }
    });
    windowStore.showShop(text, [option1, option2, option3]);
  } else if (floor === 11) {
    text = "欢迎光临11楼怪兽商店,给我100金币可以给你提升属性";
    option1 = createOption("生命值提升2000", (blockPosition: Position) => {
      if (characterStore.inventory.gold >= 100) {
        characterStore.changeAttribute("hp", 2000);
        characterStore.changeInventory("gold", -100);
      }
    });
    option2 = createOption("攻击力提升15点", (blockPosition: Position) => {
      if (characterStore.inventory.gold >= 100) {
        characterStore.changeAttribute("attack", 15);
        characterStore.changeInventory("gold", -100);
      }
    });
    option3 = createOption("防御力提升20点", (blockPosition: Position) => {
      if (characterStore.inventory.gold >= 100) {
        characterStore.changeAttribute("defence", 20);
        characterStore.changeInventory("gold", -100);
      }
    });
    windowStore.showShop(text, [option1, option2, option3]);
  }
}

function showRedOldmMan(): void {
  const mapStore = useMapStore();
  const windowStore = useWindowStore();
  const characterStore = useCharacterStore();
  const stateStore = useStateStore();
  let text: string;
  let option1: Option, option2: Option, option3: Option;
  const floor = mapStore.currentFloor;

  if (floor === 2) {
    windowStore.showDialog("红衣商人", "谢谢你救了我，这些钱你拿去吧。(获得100金币)");
    characterStore.changeInventory("gold", 100);
    mapStore.changeMapBlock({ x: 9, y: 10 }, 5);
  } else if (floor === 5) {
    text = "我是一个的钥匙商人,我这里出售各种钥匙。";
    option1 = createOption("黄钥匙(10金)", (blockPosition: Position) => {
      if (characterStore.inventory.gold >= 10) {
        characterStore.changeInventory("yellowKey", 1);
        characterStore.changeInventory("gold", -10);
      }
    });
    option2 = createOption("蓝钥匙(50金)", (blockPosition: Position) => {
      if (characterStore.inventory.gold >= 50) {
        characterStore.changeInventory("blueKey", 1);
        characterStore.changeInventory("gold", -50);
      }
    });
    option3 = createOption("红钥匙(100金)", (blockPosition: Position) => {
      if (characterStore.inventory.gold >= 100) {
        characterStore.changeInventory("redKey", 1);
        characterStore.changeInventory("gold", -100);
      }
    });
    windowStore.showShop(text, [option1, option2, option3]);
  } else if (floor === 12) {
    text = "我在这里回收钥匙,需要钱的话可以跟我换。";
    option1 = createOption("黄钥匙(7金)", (blockPosition: Position) => {
      if (characterStore.inventory.yellowKey >= 1) {
        characterStore.changeInventory("yellowKey", -1);
        characterStore.changeInventory("gold", 7);
      }
    });
    option2 = createOption("蓝钥匙(35金)", (blockPosition: Position) => {
      if (characterStore.inventory.blueKey >= 1) {
        characterStore.changeInventory("blueKey", -1);
        characterStore.changeInventory("gold", 35);
      }
    });
    option3 = createOption("红钥匙(70金)", (blockPosition: Position) => {
      if (characterStore.inventory.redKey >= 1) {
        characterStore.changeInventory("redKey", -1);
        characterStore.changeInventory("gold", 70);
      }
    });
    windowStore.showShop(text, [option1, option2, option3]);
  } else if (floor === 15) {
    if (stateStore.dialogStatuses.redMan15L === 0) {
      text = "你能来到这里说明你很强大，给我500金币，可以提升你70攻击力。";
      option1 = createOption("交出500金币", (blockPosition: Position) => {
        if (characterStore.inventory.gold >= 500) {
          characterStore.changeAttribute("attack", 70);
          characterStore.changeInventory("gold", -500);
          stateStore.changeDialogStatus("redMan15L", 1);
          windowStore.closeShop();
        }
      });
      windowStore.showShop(text, [option1]);
    } else if (stateStore.dialogStatuses.redMan15L === 1) {
      windowStore.showDialog("红衣商人", "加油小伙子,我看好你");
    }
  }
}

function showBlueOldMan(): void {
  const mapStore = useMapStore();
  const windowStore = useWindowStore();
  const characterStore = useCharacterStore();
  const stateStore = useStateStore();
  let text: string;
  let option1: Option, option2: Option, option3: Option;
  const floor = mapStore.currentFloor;
  if (floor === 2) {
    windowStore.showDialog("蓝衣老人", "谢谢你救了我, 这把剑你拿去吧.(获得银剑,攻击力提升45点)");
    characterStore.changeAttribute("attack", 45);
    mapStore.changeMapBlock({ x: 7, y: 10 }, 5);
  } else if (floor === 5) {
    text = "我是一个经验商人，对我的货物感兴趣吗？";
    option1 = createOption("提升1级(100经验)", (blockPosition: Position) => {
      if (characterStore.attributes.experience >= 100) {
        characterStore.levelUp(1);
        characterStore.changeAttribute("experience", -100);
      }
    });
    option2 = createOption("攻击力提升3点(30经验)", (blockPosition: Position) => {
      if (characterStore.attributes.experience >= 30) {
        characterStore.changeAttribute("attack", 3);
        characterStore.changeAttribute("experience", -30);
      }
    });
    option3 = createOption("防御力提升4点(30经验)", (blockPosition: Position) => {
      if (characterStore.attributes.experience >= 30) {
        characterStore.changeAttribute("defence", 4);
        characterStore.changeAttribute("experience", -30);
      }
    });
    windowStore.showShop(text, [option1, option2, option3]);
  } else if (floor === 13) {
    text = "你可以拿经验和我换点东西，需要点什么？";
    option1 = createOption("提升3级(270经验)", (blockPosition: Position) => {
      if (characterStore.attributes.experience >= 270) {
        characterStore.levelUp(3);
        characterStore.changeAttribute("experience", -270);
      }
    });
    option2 = createOption("攻击力提升10点(75经验)", (blockPosition: Position) => {
      if (characterStore.attributes.experience >= 75) {
        characterStore.changeAttribute("attack", 10);
        characterStore.changeAttribute("experience", -75);
      }
    });
    option3 = createOption("防御力提升12点(75经验)", (blockPosition: Position) => {
      if (characterStore.attributes.experience >= 75) {
        characterStore.changeAttribute("defence", 12);
        characterStore.changeAttribute("experience", -75);
      }
    });
    windowStore.showShop(text, [option1, option2, option3]);
  } else if (floor === 15) {
    if (stateStore.dialogStatuses.blueMan15L === 0) {
      text = "你能来到这里说明你很强大，给我700经验，可以提升你80防御力。";
      option1 = createOption("交出700经验", (blockPosition: Position) => {
        if (characterStore.attributes.experience >= 700) {
          characterStore.changeAttribute("defence", 80);
          characterStore.changeAttribute("experience", -700);
          stateStore.changeDialogStatus("blueMan15L", 1);
          windowStore.closeShop();
        }
      });
      windowStore.showShop(text, [option1]);
    } else if (stateStore.dialogStatuses.redMan15L === 1) {
      windowStore.showDialog("蓝衣老人", "加油小伙子,我看好你");
    }
  }
}
