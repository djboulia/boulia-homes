<script setup lang="ts">
import Title from "../common/Title.vue";
import type { WaterData } from "../../models/water";
import WaterState from "./WaterState.vue";

const props = defineProps<{
  valve: WaterData;
}>();

const emit = defineEmits(["onClick"]);

const onClick = () => {
  emit("onClick");
};
</script>

<template>
  <div class="card" @click="onClick">
    <div class="valve">
      <Title :name="valve.name" />
      <WaterState :open="valve.open" />
    </div>
  </div>
</template>

<style scoped>
.valve {
  width: 300px;
  border-radius: 20px;
  border: 1px solid #ffffff;
}
</style>
