<script setup lang="ts">
import { ref, watchEffect } from "vue";
import type { GarageData } from "~/models/garage";
import { setDoorState } from "~/api/garage";
import GroupCard from "~/components/common/GroupCard.vue";
import Garage from "./Garage.vue";

const props = defineProps<{
  garages: GarageData[];
}>();
const isLoading = ref(false);

const getGarageStatus = () => {
  if (props.garages.every((g) => g.open)) return true;
  if (props.garages.every((g) => !g.open)) return false;
  return null; // Mixed open and closed states
};

const open = ref(getGarageStatus());

watchEffect(() => {
  const currentStatus = getGarageStatus();
  console.log("current garage status:", currentStatus);

  if (currentStatus !== open.value) {
    console.log("status changed to", currentStatus);
    open.value = currentStatus;
  }
});

const onToggle = async (garage: GarageData, open: boolean) => {
  console.log(`Toggling garage ${garage.name} to ${open ? "open" : "closed"}`);

  isLoading.value = true;
  try {
    await setDoorState(garage.deviceId, open);
    garage.open = open; // Update local state after successful API call
  } catch (error) {
    console.error("Failed to toggle garage:", error);
  } finally {
    isLoading.value = false;
  }
};

const onToggleAll = async () => {
  const value = !open.value;
  try {
    for (const garage of props.garages) {
      await onToggle(garage, value);
    }
    open.value = getGarageStatus();
  } catch (error) {
    console.error("Failed to toggle garage:", error);
  }
};
</script>

<template>
  <div v-if="garages.length > 0">
    <GroupCard
      :title="'Garages'"
      :open="false"
      :options="{
        on: open === null ? 'Mixed' : 'Closed',
        off: 'Open',
        value: open == false || open === null ? true : false,
      }"
      :loading="isLoading"
      @toggleValue="onToggleAll"
    >
      <div v-for="garage in garages" :key="garage.deviceId">
        <Garage
          :garage="garage"
          @onClick="() => onToggle(garage, !garage.open)"
        />
      </div>
    </GroupCard>
  </div>
</template>

<style scoped></style>
