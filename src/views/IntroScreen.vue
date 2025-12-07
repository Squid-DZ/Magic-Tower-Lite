<template>
  <div class="intro-screen" @click="startGame">
    <div class="intro-window">
      <BaseWindow>
        <template #header>
          <div class="title">
            简介
          </div>
        </template>
        <template #content>
          <div class="text-content">
            <div :style="{ transition: transitionVal, transform: `translateY(${offsetVal})` }"
              @transitionend="tranFinished = true">
              <span>"很久以前，一位邪恶的魔王占领了传说中的魔塔..."</span><br><br>
              <span>"他囚禁了公主，夺走了神圣的宝石，世界陷入黑暗..."</span><br><br>
              <span>"无数勇者挑战魔塔，却无人归来..."</span><br><br>
              <span>"和他们一样，你踏上征程..."</span><br><br>
              <span>"击败怪物，收集钥匙，提升力量..."</span><br><br>
              <span>"登上塔顶，击败魔王，拯救世界！"</span><br><br>
              <span>"成功？失败？...昏迷中，你终于醒了过来..."</span><br><br>
            </div>
          </div>
        </template>
      </BaseWindow>
    </div>
  </div>
</template>

<script setup>
import { BaseWindow } from "@/components/windows";
import { ref, onBeforeMount, watch, onUnmounted, nextTick, onMounted } from "vue";
import router from "@/router";

const transitionVal = ref("10s");
const offsetVal = ref("70vh");
const tranFinished = ref(false);

const startGame = async () => {
  if (tranFinished.value === false) {
    offsetVal.value = "0vh";
    transitionVal.value = "none";
    tranFinished.value = true;
  } else if (tranFinished.value === true) {
    await router.push("/game");
  }
};

onMounted(() => {
  // 下一帧启用过渡并触发动画
  nextTick();
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      offsetVal.value = "0vh";
    });
  })

});
</script>



<style scoped>
.intro-screen {
  width: 100vw;
  height: 100vh;

  background: black;
  display: flex;
  justify-content: space-evenly;
  align-items: center;
}

.intro-window {
  width: 80vw;
  height: 80vh;
}

.title {
  height: 8vh;
  font-size: 3rem;
  text-align: center;
  color: white;

  font-family: "Blackadder ITC", "华文行楷";
}

.text-content {
  width: 100%;
  height: 70vh;
  padding: 5%;
  font-size: 1rem;

  overflow: hidden;
}
</style>
