<script setup lang="ts">
import type { GarageData } from "../../models/garage";
import Title from "../common/Title.vue";
import GarageState from "./GarageState.vue";

const props = defineProps<{
  garage: GarageData;
}>();

const emit = defineEmits(["onClick"]);

const onClick = () => {
  emit("onClick");
};
</script>

<template>
  <div class="card" @click="onClick">
    <div class="garage">
      <Title :name="garage.name" />
      <GarageState :open="garage.open" />
    </div>
  </div>
</template>

<style scoped>
.garage {
  width: 300px;
  border-radius: 20px;
  border: 1px solid #ffffff;
  cursor: pointer;
}
</style>
