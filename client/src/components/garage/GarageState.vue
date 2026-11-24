<script setup lang="ts">
import GarageOpen from "../../assets/garage-open.svg";
import GarageClosed from "../../assets/garage-closed.svg";

const props = defineProps<{
  open: boolean;
}>();
</script>

<template>
  <div class="status">
    <div class="iconFrame">
      <GarageOpen v-if="open" style="height: 50px" />
      <GarageClosed v-else style="height: 50px" />
    </div>
    {{ open ? "OPEN" : "CLOSED" }}
  </div>
</template>

<style scoped>
.status {
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  margin: 10px 10px;
}
.iconFrame {
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
