<template>
  <div class="setting">
    <div class="title">
      <span style="  font-size: 4rem;">设置</span><br>
    </div>
    <div class="menu">
      <span @click="saveGame">保存并退出<br></span>
      <span @click="returnGame">返回游戏<br></span>
    </div>
    <div class="bottom">

    </div>
  </div>
</template>

<script setup lang="ts">
import router from "@/router";
import { useStateStore } from "@/stores";

const saveGame = async () => {
  const stateStore = useStateStore();
  const saveSuccess = await stateStore.saveGame();
  if (saveSuccess) {
    await router.push("/home");
  } else {
    console.error("游戏保存失败");
  }
};

const returnGame = () => {
  router.go(-1);
};
</script>


<style scoped>
.setting {
  width: 100vw;
  height: 100vh;

  background: black;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.setting .title {
  width: 100%;
  height: 50%;
  padding: 40% 15% 20%;
  text-align: center;
  color: white;

  font-family: "Blackadder ITC", "华文行楷";
}
.setting .menu {
  width: 100%;
  height: 35%;
  line-height: 2.9rem;
  font-size: 1.8rem;
  text-align: center;
  color: white;
}

.setting .bottom {
  width: 100%;
  height: 15%;
}
</style>