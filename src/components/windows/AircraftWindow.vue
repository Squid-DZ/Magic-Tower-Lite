<template>
  <Transition name="aircraft-slide">
    <div class="aircraft-window" v-show="windowStore.aircraftWindow.visiable">
      <BaseWindow>
        <template #header>
          <h2 style="text-align: center;">飞行器</h2>
        </template>
        <template #content>
          <div class="aircraft-content">
            <div class="map" @click="parseAction(Action.ACK, State.FLY)">
              <div v-for="(item, index) of mapStore.getMapByFloor(windowStore.aircraftWindow.floor)" :key="index"
                style="position: relative;">
                <img :src="getImageUrl(item.toString())" alt="">
              </div>
            </div>
            <div class="arrow">
              <img src="@/assets/images/arrow_up.png" alt="" style="width: 60%;"
                @click="windowStore.changeAircraftFloor(+1)">
              <div class="floor">L {{ windowStore.aircraftWindow.floor }}</div>
              <img src="@/assets/images/arrow_down.png" alt="" style="width: 60%;"
                @click="windowStore.changeAircraftFloor(-1)">
            </div>
          </div>
        </template>
      </BaseWindow>
    </div>
  </Transition>

</template>

<script setup lang="ts">
import { BaseWindow } from "@/components/windows";
import { useWindowStore, useMapStore } from "@/stores";
import { getImageUrl } from "@/services/utils";
import { parseAction } from "@/services/parse";
import { Action, State } from "@/types/constant";
const windowStore = useWindowStore();
const mapStore = useMapStore();
</script>

<style scoped>
.aircraft-window {
  width: 90%;
  height: 90%;

  position: absolute;
  bottom: 50%;
  left: 50%;
  transform: translateX(-50%) translateY(+50%);
  z-index: 3;
}

.aircraft-slide-enter-from,
.aircraft-slide-leave-to {
  clip-path: inset(0 50% 0 50%);
  opacity: 0.2;
}

.aircraft-slide-enter-active,
.aircraft-slide-leave-active {
  transition: all 0.8s ease;
}

.aircraft-slide-enter-to,
.aircraft-slide-leave-from {
  clip-path: inset(0 0 0 0);
  opacity: 1;
}


.aircraft-content {
  width: 100%;
  height: 100%;

  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
  align-content: space-around;
  align-items: center;
}

.map {
  width: 60%;
  margin: 5%;
  border: 0.1rem solid rgb(141, 140, 146);
  display: grid;
  grid-template-rows: repeat(11, 1fr);
  grid-template-columns: repeat(11, 1fr);
  row-gap: 0;
  column-gap: 0;
}

.map img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  vertical-align: middle;
}

.arrow .floor {
  margin: 15% 0%;
  font-size: 1.2rem;
}

.arrow {
  width: 30%;
  height: 100%;

  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
}
</style>