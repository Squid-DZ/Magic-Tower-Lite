<template>
  <div class="control-area">
    <div class="setting-box" style="position: relative;">
      <img src="@/assets/images/setting.png" alt="" style="width: 35%; position: absolute;left:7%;bottom: 5%;"
        @click="router.push('/setting')">
    </div>
    <div class="controller-box">
      <div></div>

      <div class="up" @click="controller(Action.UP, stateStore.currentState)"
        @touchstart="startLongPress(Action.UP, stateStore.currentState)" @touchend="endLongPress()"
        @touchcancel="endLongPress()"></div>
      <div></div>

      <div class="left" @click="controller(Action.LEFT, stateStore.currentState)"
        @touchstart="startLongPress(Action.LEFT, stateStore.currentState)" @touchend="endLongPress()"
        @touchcancel="endLongPress()"></div>

      <div class="ack" @click="controller(Action.ACK, stateStore.currentState)"></div>

      <div class="right" @click="controller(Action.RIGHT, stateStore.currentState)"
        @touchstart="startLongPress(Action.RIGHT, stateStore.currentState)" @touchend="endLongPress()"
        @touchcancel="endLongPress()"></div>
      <div></div>

      <div class="down" @click="controller(Action.DOWN, stateStore.currentState)"
        @touchstart="startLongPress(Action.DOWN, stateStore.currentState)" @touchend="endLongPress()"
        @touchcancel="endLongPress()"></div>
      <div></div>
    </div>
    <div class="items-box">
      <div class="items">
        <h4>道具</h4>
        <img src="@/assets/images/66.jpg" alt="" v-if="characterStore.inventory.aircraft === 1"
          @click="aircraftSwitch()">
        <img src="@/assets/images/59.jpg" alt="" v-if="characterStore.inventory.beastiary === 1"
          @click="beastiarySwitch()">
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { watch } from "vue";
import router from "@/router";
import { useCharacterStore, useStateStore, useWindowStore } from "@/stores";
import { parseAction } from "@/services/parse";
import { State, Action } from "@/types/constant";

const characterStore = useCharacterStore();
const stateStore = useStateStore();
const windowStore = useWindowStore();
const emits = defineEmits(["heroMove", "setAutoMoveSwitch"]);
let longPressTimer: ReturnType<typeof setTimeout>;
let longPressInterval: ReturnType<typeof setTimeout>;

const controller = (action: Action, state: State): void => {
  emits("setAutoMoveSwitch", false);
  emits("heroMove", action, state);
  parseAction(action, state);
};

const startLongPress = (action: Action, state: State) => {
  longPressTimer = setTimeout(() => {
    longPressInterval = setInterval(() => {
      controller(action, state);
    }, 100);
  }, 500);
};

const endLongPress = () => {
  clearTimeout(longPressTimer);
  clearInterval(longPressInterval);
};

watch(() => stateStore.currentState, endLongPress);

const aircraftSwitch = () => {
  emits("setAutoMoveSwitch", false);
  if (stateStore.currentState === State.MOVE) {
    windowStore.showAircraftWindow();
  } else if (stateStore.currentState === State.FLY) {
    if (windowStore.aircraftWindow.visiable) windowStore.closeAircraft();
  }
};

const beastiarySwitch = () => {
  emits("setAutoMoveSwitch", false);
  if (stateStore.currentState === State.MOVE) {
    windowStore.showBeastiaryWindow();
  } else if (stateStore.currentState === State.READ) {
    if (windowStore.beastiaryWindow.visiable) windowStore.closeBeastiary();
  }
};
</script>

<style scoped>
.control-area {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: nowrap;
}

.control-area .setting-box {
  flex: 1;
  height: 100%;
}

.control-area .controller-box {
  aspect-ratio: 1/1;
  height: 100%;
  max-height: 200px;
}

.control-area .items-box {
  flex: 1;
  height: 100%;
}

.control-area .controller-box {
  display: grid;
  grid-template-rows: repeat(3, 1fr);
  grid-template-columns: repeat(3, 1fr);
}

.controller-box .up {
  background: url(@/assets/images/up.png) center/contain no-repeat;
}

.controller-box .down {
  background: url(@/assets/images/down.png) center/contain no-repeat;
}

.controller-box .left {
  background: url(@/assets/images/left.png) center/contain no-repeat;
}

.controller-box .right {
  background: url(@/assets/images/right.png) center/contain no-repeat;
}

.controller-box .ack {
  background: url(@/assets/images/circle.png) center/contain no-repeat;
}

.items {
  background: url(@/assets/images/5.jpg);
  min-height: 40%;
  width: 60%;
  margin: 0 18%;
  text-align: center;
  color: white;
  border: 0.1rem solid orange;
}

.items img {
  width: 70%;
}
</style>