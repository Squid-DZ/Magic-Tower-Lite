<template>
  <Transition name="dialog-slide">
    <div class="dialog-window" v-show="windowStore.dialogWindow.visiable">
      <BaseWindow @click="parseAction(Action.ACK, stateStore.currentState)">
        <template #header>
          {{ windowStore.dialogWindow.name }}:
        </template>
        <template #content>
          <div style="text-indent: 2em;">
            {{ contentText }}
          </div>
        </template>
      </BaseWindow>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { BaseWindow } from "@/components/windows"
import { parseAction } from "@/services/parse"
import { useStateStore, useWindowStore } from "@/stores"
import { Action } from "@/types/constant"
import { watch, ref } from "vue"

const stateStore = useStateStore()
const windowStore = useWindowStore()

const contentText = ref<string>('')

// 打字机效果(只有在每次对话框弹出时才可能内容变化)
watch(() => windowStore.dialogWindow.content, async (newValue) => {
  // 清空原来的文本
  contentText.value = ''
  // 打字机逐步替换新文本
  const text = newValue;
  // 打字开始
  windowStore.setDialogTypingFlag(true)
  for (let i = 0; !!text[i]; i++) {
    // 循环时中断打字机(点击了确定或者对话框) 或者对话框关闭时
    if (!windowStore.dialogWindow.typingFlag || !windowStore.dialogWindow.visiable) {
      contentText.value = text
      break
    }
    await new Promise((resolve) => {
      setTimeout(() => {
        contentText.value += text[i]
        resolve(true)
      }, 100)
    })
  }
  // 关闭窗口时会重新设置typingFlag为false
})

</script>

<style scoped>
.dialog-window {
  width: 90%;
  height: 32%;

  position: absolute;
  bottom: 0;
  left: 5%;
  z-index: 3;
}

.dialog-slide-enter-from,
.dialog-slide-leave-to {
  transform: translateY(100%);
  opacity: 0;
}

.dialog-slide-enter-active,
.dialog-slide-leave-active {
  transition: all .4s ease;
}

.dialog-slide-enter-to,
.dialog-slide-leave-from {
  transform: translateY(0%);
  opacity: 1;
}
</style>