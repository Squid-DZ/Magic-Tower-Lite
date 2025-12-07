<template>
  <Transition name="battle-slide">
    <div class="battle-window" v-show="windowStore.battleWindow.visiable">
      <BaseWindow>
        <template #header>
          <h2 style="text-align: center;font-size: 1rem;margin: 1%;">
            战斗
          </h2>
        </template>
        <template #content>
          <div class="sides">
            <div class="hero-side">
              <img src="@/assets/images/76.jpg" alt="" class="hero-icon"
                :class="{ 'attack-left': heroSide, 'attacked-left': monsterSide }">
              <h4>勇士</h4>
              <span>生命： <em :class="{ 'attacked-text': monsterSide }">{{ windowStore.battleWindow.heroAttr.hp
              }}</em></span>
              <span>攻击： <em>{{ windowStore.battleWindow.heroAttr.attack }}</em></span>
              <span>防御： <em>{{ windowStore.battleWindow.heroAttr.defence }}</em></span>
            </div>
            <div class="monster-side">
              <img :src="getImageUrl(windowStore.battleWindow.monster.ID.toString())" alt="" class="monster-icon"
                :class="{ 'attack-right': monsterSide, 'attacked-right': heroSide }">
              <h4>{{ windowStore.battleWindow.monster.NA }}</h4>
              <span>生命： <em :class="{ 'attacked-text': heroSide }">{{ windowStore.battleWindow.monster.HP }}</em></span>
              <span>攻击： <em>{{ windowStore.battleWindow.monster.AT }}</em></span>
              <span>防御： <em>{{ windowStore.battleWindow.monster.DE }}</em></span>
            </div>
            <img src="@/assets/images/boom.png" alt="" v-show="monsterSide" :class="{ 'boom-icon-left': !heroSide }">
            <img src="@/assets/images/boom.png" alt="" v-show="heroSide" :class="{ 'boom-icon-right': heroSide }">
          </div>
        </template>
      </BaseWindow>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { BaseWindow } from "@/components/windows";
import { getImageUrl } from "@/services/utils";
import { useWindowStore } from "@/stores";
import { computed, ref, watch } from "vue";

const windowStore = useWindowStore();
const heroSide = computed(() => windowStore.battleWindow.side === 0);
const monsterSide = computed(() => windowStore.battleWindow.side === 1);

</script>

<style scoped>
.battle-window {
  width: 80%;
  height: 60%;

  position: absolute;
  bottom: 15%;
  left: 10%;
  z-index: 3;
}

.battle-slide-enter-from,
.battle-slide-leave-to {
  transform: scale(0);
  opacity: 0;
}

.battle-slide-enter-active,
.battle-slide-leave-active {
  transition: all 1s ease;
}

.battle-slide-enter-to,
.battle-slide-leave-from {
  transform: scale(1);
  opacity: 1;
}

.sides {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: space-evenly;
  flex-wrap: nowrap;
  align-items: center;
}

.hero-side {
  width: 50%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  font-size: 0.9rem;
  position: relative;
}

.monster-side {
  width: 50%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  font-size: 0.9rem;
  position: relative;
}

.hero-icon,
.monster-icon {
  width: 35%;
}

.attack-left {
  animation: attackLeft 250ms ease;
}

.attack-right {
  animation: attackRight 250ms ease;
}

@keyframes attackLeft {
  from {
    transform: translateX(0);
  }

  50% {
    transform: translateX(25px);
  }

  to {
    transform: translateX(0px);
  }
}

@keyframes attackRight {
  from {
    transform: translateX(0);
  }

  50% {
    transform: translateX(-25px);
  }

  to {
    transform: translateX(0px);
  }
}

.attacked-left {
  animation: isAttackedLeft 250ms ease;
}

.attacked-right {
  animation: isAttackedRight 250ms ease;
}

@keyframes isAttackedLeft {
  from {
    opacity: 1;
    transform: translateX(0) rotate(0);
  }

  50% {
    transform: translateX(-5px) rotate(-12deg);
  }

  to {
    transform: translateX(0px) rotate(0);
  }
}

@keyframes isAttackedRight {
  from {
    transform: translateX(0) rotate(0);
  }

  50% {
    transform: translateX(5px) rotate(12deg);
  }

  to {
    transform: translateX(0px) rotate(0);
  }
}

.boom-icon-left {
  width: 50px;
  position: absolute;
  left: 25%;
  top: 20%;
  animation: boomLeft 250ms ease forwards;
}

.boom-icon-right {
  width: 50px;
  position: absolute;
  right: 25%;
  top: 20%;
  animation: boomRight 250ms ease forwards;
}

@keyframes boomLeft {
  from {
    transform: translateX(0);
    opacity: 1;
  }

  to {
    transform: translateX(-11px);
    opacity: 0;
  }
}

@keyframes boomRight {
  from {
    transform: translateX(0);
    opacity: 1;
  }

  to {
    transform: translateX(11px);
    opacity: 0;
  }
}

.attacked-text {
  color: red;
  font-size: small;
  transition: 200ms;
}
</style>