import {
  getBaseHandler,
  getBattleHandler,
  getEventHandler,
  getItemHandler,
  getShopHandler,
} from "@/services/handlers";
import { BASE_IDS, ITEM_IDS, EVENT_IDS, SHOP_IDS, MONSTER_IDS } from "@/types/constant";

export const getMainHandler = (): ((blockPosition: Position, blockId: number) => boolean) => {
  const baseHandler = getBaseHandler();
  const itemHandler = getItemHandler();
  const eventHandler = getEventHandler();
  const shopHandler = getShopHandler();
  const battleHandler = getBattleHandler();
  return (blockPosition: Position, blockId: number) => {
    if (BASE_IDS.has(blockId)) return baseHandler[blockId](blockPosition) ?? false;
    else if (ITEM_IDS.has(blockId)) return itemHandler[blockId](blockPosition) ?? false;
    else if (EVENT_IDS.has(blockId)) return eventHandler[blockId](blockPosition) ?? false;
    else if (SHOP_IDS.has(blockId)) return shopHandler[blockId](blockPosition) ?? false;
    else if (MONSTER_IDS.has(blockId)) return battleHandler[blockId](blockPosition) ?? false;
  };
};
