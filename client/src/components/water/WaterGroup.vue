<script setup lang="ts">
import { ref, watchEffect } from "vue";
import GroupCard from "../common/GroupCard.vue";
import Water from "./Water.vue";
import type { WaterData } from "../../models/water";
import { setWaterValveState } from "~/api/water.ts";

const props = defineProps<{
  valves: WaterData[];
}>();
const isLoading = ref(false);

const getOpenStatus = () => {
  return props.valves.every((g) => g.open);
};

const open = ref(getOpenStatus());

watchEffect(() => {
  const currentOpenStatus = getOpenStatus();
  if (currentOpenStatus !== open.value) {
    console.log("open status changed to", currentOpenStatus);
    open.value = currentOpenStatus;
  }
});

const onToggle = async (valve: WaterData, open: boolean) => {
  console.log(`Toggling water ${valve.name} to ${open ? "open" : "closed"}`);

  isLoading.value = true;
  try {
    await setWaterValveState(valve.deviceId, open);
    valve.open = open; // Update local state after successful API call
  } catch (error) {
    console.error("Failed to toggle water valve:", error);
  } finally {
    isLoading.value = false;
  }
};

const onToggleAll = async () => {
  const value = !open.value;
  try {
    for (const valve of props.valves) {
      await onToggle(valve, value);
    }
    open.value = getOpenStatus();
  } catch (error) {
    console.error("Failed to toggle water valve group:", error);
  }
};
</script>

<template>
  <div v-if="valves.length > 0">
    <GroupCard
      :title="'Water Valves'"
      :open="false"
      :options="{ on: 'Off', off: 'On', value: !open }"
      :loading="isLoading"
      @toggleValue="onToggleAll"
    >
      <div v-for="valve in valves" :key="valve.deviceId">
        <Water :valve="valve" @onClick="() => onToggle(valve, !valve.open)" />
      </div>
    </GroupCard>
  </div>
</template>

<style scoped></style>
