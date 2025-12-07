<template>
  <div class="game-main">
    <div class="head">
      <StatusBar />
    </div>
    <div class="middle">
      <GameScreen
        :heroImgUrl="heroImgUrl"
        :autoMoveSwitch="autoMoveSwitch"
        @setAutoMoveSwitch="setAutoMoveSwitch"
        @heroMove="changeHeroImg"
      />
    </div>
    <div class="bottom">
      <ControlArea
        @heroMove="changeHeroImg"
        @setAutoMoveSwitch="setAutoMoveSwitch"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { StatusBar, GameScreen, ControlArea } from "@/components";
import { getImageUrl } from "@/services/utils";
import { State, Action } from "@/types/constant";
import { ref } from "vue";

const heroImgUrl = ref<string>(getImageUrl("76"));
const changeHeroImg = (action: Action, state: State): void => {
  if (state === State.MOVE) {
    switch (action) {
      case Action.UP:
        heroImgUrl.value = getImageUrl("77");
        break;
      case Action.DOWN:
        heroImgUrl.value = getImageUrl("76");
        break;
      case Action.LEFT:
        heroImgUrl.value = getImageUrl("74");
        break;
      case Action.RIGHT:
        heroImgUrl.value = getImageUrl("75");
        break;
    }
  }
};

// 自动寻路开关
const autoMoveSwitch = ref(false);
const setAutoMoveSwitch = (value: boolean) => {
  autoMoveSwitch.value = value;
};
</script>

<style scoped>
.game-main {
  width: 100vw;
  height: 100vh;
  background: url("@/assets/images/82.jpg");

  display: flex;
  flex-direction: column;
  align-items: stretch;
}
.game-main .head {
  width: 100%;
  height: 20%;
  padding: 7% 5% 0%;
  flex: 0 0 auto;
}
.game-main .middle {
  aspect-ratio: 1/1;
  flex: 0 0 auto;
  width: 100%;
  padding: 5%;
}
.game-main .bottom {
  width: 100%;
  padding: 2%;
  flex: 1;
  min-height: 0;
}
</style>