<template>
  <div class="status-bar">
    <table class="status-table">
      <tbody>
        <tr class="top">
          <td colspan="4">
            <h2>第{{ mapStore.currentFloor }}层</h2>
          </td>
        </tr>
        <tr>
          <td class="left"><img
              src="@/assets/images/redKey.png"
              alt=""
            >{{ characterStore.inventory.redKey }}</td>
          <td
            rowspan="3"
            class="middle"
          >
            <img
              src="@/assets/images/76.jpg"
              alt=""
              style="width: 27%;"
            ><br>
            <img
              src="@/assets/images/level.png"
              alt=""
            >{{ characterStore.attributes.level }}
            <img
              src="@/assets/images/experience.png"
              alt=""
            >{{ characterStore.attributes.experience }}
            <img
              src="@/assets/images/gold.png"
              alt=""
            >{{ characterStore.inventory.gold }}
          </td>
          <td class="right"><img
              src="@/assets/images/hp.png"
              alt=""
            >{{ characterStore.attributes.hp }}</td>
        </tr>
        <tr>
          <td class="left"><img
              src="@/assets/images/yellowKey.png"
              alt=""
            >{{ characterStore.inventory.yellowKey }}</td>
          <td class="right"><img
              src="@/assets/images/defence.png"
              alt=""
            >{{ characterStore.attributes.defence }}</td>
        </tr>
        <tr>
          <td class="left"><img
              src="@/assets/images/blueKey.png"
              alt=""
            >{{ characterStore.inventory.blueKey }}</td>
          <td class="right"><img
              src="@/assets/images/attack.png"
              alt=""
            >{{ characterStore.attributes.attack }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { useCharacterStore, useMapStore } from "@/stores";

const characterStore = useCharacterStore();
const mapStore = useMapStore();
</script>

<style scoped>
.status-bar {
  width: 100%;
  height: 100%;
}
.status-table {
  width: 100%;
  height: 100%;
  border-collapse: collapse;
  color: white;
  font-size: small;
  background: url(@/assets/images/5.jpg);
}
.status-table .left,
.right {
  width: 30%;
}
.status-table .middle {
  width: 40%;
}
.status-table th,
td {
  border: 0.1rem solid orange; /* 加粗橙色边框 */
  text-align: center;
}
.status-table img {
  width: 1rem;
}
</style>