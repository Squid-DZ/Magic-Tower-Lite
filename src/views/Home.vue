<template>
  <div class="home-main">
    <div class="title">
      <span style="font-size: 4rem;"><b>魔 塔</b></span><br>
      <span style="font-size: 2.5rem;">Magic Tower</span>
    </div>
    <div class="menu">
      <span @click="gameStart" v-if="loadSuccess === false">开始游戏<br></span>
      <span @click="gameContinue" v-if="loadSuccess">继续游戏<br></span>
      <span @click="gameRestart" v-if="loadSuccess">重新开始<br></span>

    </div>
    <div class="bottom">

    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, onBeforeMount } from "vue";
import router from "@/router";
import { useStateStore, useMapStore, useCharacterStore } from "@/stores";

// 加载游戏存档
// 正常情况，返回false意味着没有存档
let loadSuccess = ref<boolean>(false);

const loadGameSave = async (): Promise<boolean> => {
  const stateStore = useStateStore();
  const loadSuccess = await stateStore.loadGameSave();
  if (loadSuccess) return true;
  else return false;
};
onBeforeMount(async () => {
  loadSuccess.value = await loadGameSave();
});

const gameStart = (): void => {
  router.push("/introScreen");
};

const gameContinue = async () => {
  if (loadSuccess.value) {
    router.push("/game");
  } else {
    alert("存档文件损坏！");
  }
};

const gameRestart = async () => {
  const mapStore = useMapStore();
  const characterStore = useCharacterStore();
  const stateStore = useStateStore();
  const clearSuccess = await stateStore.clearSave();

  if (clearSuccess) {
    characterStore.reset();
    mapStore.reset();
    stateStore.reset();
    router.push("/introScreen");
  } else {
    alert("重启失败，请稍后重试");
  }
};
</script>

<style scoped>
.home-main {
  width: 100vw;
  height: 100vh;

  background: black;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.home-main .title {
  width: 100%;
  height: 50%;
  padding: 40% 15% 20%;
  text-align: center;
  color: white;

  font-family: fantasy, cursive;
}

.home-main .menu {
  width: 100%;
  height: 35%;
  line-height: 3rem;
  font-size: 2rem;
  text-align: center;
  color: white;
  font-family: sans-serif;

}

.home-main .bottom {
  width: 100%;
  height: 15%;
}
</style>