<template>
  <Transition name="message-slide">
    <div class="message-window" v-show="windowStore.messageWindow.visiable">
      <BaseWindow>
        <template #content>
          <div style="text-align: center;">
            {{ windowStore.messageWindow.content }}
          </div>
        </template>
      </BaseWindow>
      <slot name="content"></slot>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { BaseWindow } from "@/components/windows";
import { useWindowStore } from "@/stores";
const windowStore = useWindowStore();
</script>

<style scoped>
.message-window {
  width: 80%;
  height: 12%;

  position: absolute;
  bottom: 45%;
  left: 50%;
  transform: translateX(-50%);
  z-index: 4;
}

.message-slide-enter-from,
.message-slide-leave-to {
  opacity: 0;
}

.message-slide-enter-active,
.message-slide-leave-active {
  transition: all .2s ease;
}

.message-slide-enter-to,
.message-slide-leave-from {
  opacity: 1;
}
</style>