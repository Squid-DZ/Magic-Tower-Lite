<template>
  <div class="game-screen">
    <div class="map" ref="mapRef">
      <div v-for="(item, index) of mapStore.currentMap" :key="index" style="position: relative;"
        @click="autoNavigateTo(toRaw(mapStore.currentMap), positionTrans(index) as Position)">
        <img :src="getImageUrl(item.toString())" alt="" class="map-block-img">
      </div>
      <!-- hero图片 -->
      <img :src="props.heroImgUrl" alt="" class="hero" v-if="mapBlockWidth !== 0"
        :style="{ width: `${mapBlockWidth}px`, height: `${mapBlockWidth}px`, top: `${heroPosition.y}px`, left: `${heroPosition.x}px` }" />

      <DialogWindow />
      <MessageWindow />
      <BattleWindow />
      <ShopWindow />
      <BeastiaryWindow />
      <AircraftWindow />
    </div>

  </div>
</template>

<script setup lang="ts">
import { toRaw, watch, ref, onMounted, computed, nextTick } from "vue";
import {
  useCharacterStore,
  useMapStore,
  useStateStore,
  useWindowStore,
} from "@/stores";
import { getImageUrl, positionTrans } from "@/services/utils";
import {
  DialogWindow,
  MessageWindow,
  BattleWindow,
  ShopWindow,
  BeastiaryWindow,
  AircraftWindow,
} from "./windows";
import { State, Action } from "@/types/constant";
import { parseAction } from "@/services/parse";
import { aStar } from "@/services/utils";
const characterStore = useCharacterStore();
const mapStore = useMapStore();
const windowStore = useWindowStore();
const stateStore = useStateStore();

mapStore.loadMap(mapStore.currentFloor, "fly");
characterStore.loadHero(mapStore.currentFloor, "default");

const props = defineProps({
  heroImgUrl: {
    type: String,
    require: true,
  },
  autoMoveSwitch: {
    type: Boolean,
    default: false,
  },
});

// 获取地图DOM对象
const mapRef = ref<HTMLElement>();
let mapBlockWidth = ref<number>(0);
onMounted(() => setMapBlockWidth())

// 将逻辑坐标转化成实际坐标
const heroPosition = computed<Position>(() => {
  const characterStore = useCharacterStore();
  const currentX = characterStore.currentPosition.x;
  const currentY = characterStore.currentPosition.y;
  return { x: currentX * mapBlockWidth.value, y: currentY * mapBlockWidth.value }
})

const emits = defineEmits(["heroMove", "setAutoMoveSwitch"]);
// 自动寻路使用的Interval
let moveInterval: ReturnType<typeof setTimeout>;

const autoNavigateTo = (map: number[], endPosition: Position): void => {
  stopAutoMove();
  if (stateStore.currentState === State.MOVE) {
    emits("setAutoMoveSwitch", true);
    const actions: Action[] = aStar(
      map,
      toRaw(characterStore.currentPosition),
      endPosition
    );
    let act = actions.shift();
    moveInterval = setInterval(() => {
      if (act !== null && act !== undefined) {
        emits("heroMove", act, stateStore.currentState);
        parseAction(act, stateStore.currentState);
        act = actions.shift();
      } else {
        emits("setAutoMoveSwitch", false);
      }
    }, 200);
  }
};

const stopAutoMove = () => {
  clearInterval(moveInterval);
};
const setMapBlockWidth = () => {
  const mapBlock = mapRef.value?.children[0].getBoundingClientRect();
  mapBlockWidth.value = Number(mapBlock?.width.toFixed(3));
}
watch(
  () => props.autoMoveSwitch,
  (newValue) => {
    if (!newValue) {
      stopAutoMove();
    }
  }
);
watch(() => mapStore.currentFloor, () => {
  // 重新刷新玩家位置
  mapBlockWidth.value = 0;
  requestAnimationFrame(setMapBlockWidth);
})
</script>

<style scoped>
.game-screen {
  width: 100%;
  height: 100%;
  border: 0.1rem solid orange;
  overflow: hidden;
}

.game-screen .map {
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-rows: repeat(11, 1fr);
  grid-template-columns: repeat(11, 1fr);
  row-gap: 0;
  column-gap: 0;
  position: relative;
}

.game-screen .map .map-block-img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
}

.game-screen .map .hero {
  position: absolute;
  z-index: 2;
  transition: 200ms linear;
}
</style>