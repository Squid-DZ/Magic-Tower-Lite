<template>
  <div class="base-window">
    <div class="header">
      <slot name="header"></slot>
    </div>
    <div class="content">
      <slot name="content"></slot>
    </div>
  </div>
</template>
  
  <script setup lang="ts">
</script>
  
  <style scoped>
.base-window {
  width: 100%;
  height: 100%;
  padding: 1%;

  background-origin: padding-box;
  background: rgba(82, 81, 81, 0.849);

  border: 0.4rem solid transparent;
  border-image: url(@/assets/images/border1.png) 10 round;
  border-radius: 9%;

  font-size: 0.75rem;
  color: white;
  overflow-wrap: break-word;
}
.base-window header {
  font-weight: bold;
}
</style>