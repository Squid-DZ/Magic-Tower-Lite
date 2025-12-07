<template>
  <Transition name="beastiary-slide">
    <div class="beastiary-window" v-show="windowStore.beastiaryWindow.visiable">
      <BaseWindow>
        <template #header>
          <h2 style="text-align: center;">怪物图鉴</h2>
        </template>
        <template #content>
          <table class="beastiary-table">
            <thead>
              <tr>
                <td></td>
                <td style="width: 20%;">名称</td>
                <td>生命</td>
                <td>攻击</td>
                <td>防御</td>
                <td>金币</td>
                <td>经验</td>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) of beastiaryData" :key="index">
                <td><img :src="getImageUrl(`${item.ID}`)" alt="" style="width: 70%;"></td>
                <td>{{ item.NA }}</td>
                <td>{{ item.HP }}</td>
                <td>{{ item.AT }}</td>
                <td>{{ item.DE }}</td>
                <td>{{ item.GO }}</td>
                <td>{{ item.EX }}</td>
              </tr>
            </tbody>
          </table>
        </template>
      </BaseWindow>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import BaseWindow from "@/components/windows/BaseWindow.vue";
import { useWindowStore } from "@/stores";
import { computed } from "vue";
import { getImageUrl } from "@/services/utils";

const windowStore = useWindowStore();
const beastiaryData = computed(() => windowStore.beastiaryWindow.data);

console.log(windowStore.beastiaryWindow.visiable);

</script>

<style scoped>
.beastiary-window {
  width: 90%;
  height: 90%;

  position: absolute;
  bottom: 50%;
  left: 50%;
  transform: translateX(-50%) translateY(+50%);
  z-index: 3;
}

.beastiary-slide-enter-from,
.beastiary-slide-leave-to {
  clip-path: inset(0 50% 0 50%);
  opacity: 0.2;
}

.beastiary-slide-enter-active,
.beastiary-slide-leave-active {
  transition: all 0.8s ease;
}

.beastiary-slide-enter-to,
.beastiary-slide-leave-from {
  clip-path: inset(0 0 0 0);
  opacity: 1;
}


.beastiary-table {
  border-collapse: collapse;
  text-align: center;
  font-size: 1rem;
}

.beastiary-table td {
  width: 10%;

}

.monster-item {
  width: 100%;
  display: flex;
}
</style>