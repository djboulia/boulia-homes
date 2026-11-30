<script setup lang="ts">
import { storeToRefs } from "pinia";
import { useDeviceStore } from "../stores/device";
import { ref, watchEffect } from "vue";
import ThermostatGroup from "./thermostat/ThermostatGroup.vue";
import CameraGroup from "./camera/CameraGroup.vue";
import GarageGroup from "./garage/GarageGroup.vue";
import LockGroup from "./lock/LockGroup.vue";
import WaterGroup from "./water/WaterGroup.vue";
import HomeHeader from "./home/HomeHeader.vue";

const getThermostats = (homeId: string) => {
  if (!homes.value) return [];
  const home = homes.value.find((h) => h.id === homeId);
  if (!home) return [];
  return home.locations.flatMap((location) => location.thermostats || []);
};

const getCameras = (homeId: string) => {
  if (!homes.value) return [];
  const home = homes.value.find((h) => h.id === homeId);
  if (!home) return [];
  return home.locations.flatMap((location) => location.cameras || []);
};

const getGarages = (homeId: string) => {
  if (!homes.value) return [];
  const home = homes.value.find((h) => h.id === homeId);
  if (!home) return [];
  return home.locations.flatMap((location) => location.garages || []);
};

const getLocks = (homeId: string) => {
  if (!homes.value) return [];
  const home = homes.value.find((h) => h.id === homeId);
  if (!home) return [];
  return home.locations.flatMap((location) => location.locks || []);
};

const getValves = (homeId: string) => {
  if (!homes.value) return [];
  const home = homes.value.find((h) => h.id === homeId);
  if (!home) return [];
  return home.locations.flatMap((location) => location.waterValves || []);
};

const deviceStore = useDeviceStore();
const { isLoading, getHomes, homes } = storeToRefs(deviceStore);
const activeHome = ref(0);
const activeThermostats = ref(
  getThermostats(homes.value?.[activeHome.value]?.id || ""),
);
const activeCameras = ref(
  getCameras(homes.value?.[activeHome.value]?.id || ""),
);
const activeGarages = ref(
  getGarages(homes.value?.[activeHome.value]?.id || ""),
);
const activeLocks = ref(getLocks(homes.value?.[activeHome.value]?.id || ""));
const activeValves = ref(getValves(homes.value?.[activeHome.value]?.id || ""));

watchEffect(() => {
  if (isLoading.value) return;

  if (homes.value) {
    console.log("homes changed", homes.value);
    const homeId = homes.value?.[activeHome.value]?.id;
    if (homeId) {
      console.log("active home changed to:", homeId);
      activeThermostats.value = getThermostats(homeId);
      activeCameras.value = getCameras(homeId);
      activeGarages.value = getGarages(homeId);
      activeLocks.value = getLocks(homeId);
      activeValves.value = getValves(homeId);
    } else {
      console.error("No active home found for home: ", activeHome.value);
    }
  } else {
    console.error("No homes available");
  }
});

console.log("getHomes", isLoading, getHomes, homes);
console.log("activeLocks", activeLocks.value);
console.log("activeValves", activeValves.value);
</script>

<template>
  <div v-if="isLoading"><VueSpinnerDots size="50" color="white" /></div>
  <div v-else>
    <HomeHeader :homes="homes" @onChange="activeHome = $event" />

    <div v-if="homes">
      <CameraGroup :cameras="activeCameras" />
      <ThermostatGroup :thermostats="activeThermostats" />
      <GarageGroup :garages="activeGarages" />
      <LockGroup :locks="activeLocks" />
      <WaterGroup :valves="activeValves" />
    </div>

    <div v-else>
      <p>No homes available!</p>
      <p>
        activeHome:
        {{ activeHome }}
      </p>
      <p>homes: {{ JSON.stringify(homes) }}</p>
    </div>
  </div>
</template>

<style scoped></style>
