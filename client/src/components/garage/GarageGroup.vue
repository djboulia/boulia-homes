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

const getClosedStatus = () => {
  return props.garages.every((g) => !g.open);
};

const open = ref(!getClosedStatus());

watchEffect(() => {
  const currentClosedStatus = getClosedStatus();
  console.log("current open status:", !currentClosedStatus);

  if (!currentClosedStatus !== open.value) {
    console.log("closed status changed to", !currentClosedStatus);
    open.value = !currentClosedStatus;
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
    open.value = !getClosedStatus();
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
      :options="{ on: 'Closed', off: 'Open', value: !open }"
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
