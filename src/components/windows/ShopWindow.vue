<template>
  <Transition name="shop-slide">
    <div class="battle-window" v-show="windowStore.shopWindow.visiable">
      <BaseWindow>
        <template #header>
          <div style="font-size: 1rem;margin: 1%;text-indent: 2em;">
            {{ windowStore.shopWindow.greeting }}
          </div>
        </template>
        <template #content>
          <div class="options">
            <div v-for="(item, index) in windowStore.shopWindow.options" :key="index" class="opt"
              :class="{ 'current-opt': index === windowStore.shopWindow.select }" @click="selectOpt(index)">
              {{ item.text }}
            </div>
          </div>
          <div class="ackButton" @click="parseAction(Action.ACK, State.SHOP)"> 确定 </div>
        </template>
      </BaseWindow>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { BaseWindow } from "@/components/windows";
import { getImageUrl } from "@/services/utils";
import { useWindowStore } from "@/stores";
import { parseAction } from "@/services/parse";
import { Action, State } from "@/types/constant";
const windowStore = useWindowStore();

const selectOpt = (targetOptNum: number) => {
  windowStore.changeShopSelect(targetOptNum - windowStore.shopWindow.select);
};
</script>
<style scoped>
.battle-window {
  width: 90%;
  height: 55%;

  position: absolute;
  bottom: 30%;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
}

.shop-slide-enter-from,
.shop-slide-leave-to {
  clip-path: inset(0 50% 0 50%);
  opacity: 0.2;
}

.shop-slide-enter-active,
.shop-slide-leave-active {
  transition: all 0.8s ease;
}

.shop-slide-enter-to,
.shop-slide-leave-from {
  clip-path: inset(0 0 0 0);
  opacity: 1;
}

.options {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;

  font-size: 0.9rem;
}

.current-opt {
  border: 2px solid orange;
  /* 高亮边框样式 */
  border-radius: 2px;
}

.ackButton {
  position: absolute;
  right: 0;
  bottom: 0;
  margin: 3%;
  padding: 2.3px;
  font-size: 0.9rem;
  border: 0.1rem dashed orange;
}
</style>