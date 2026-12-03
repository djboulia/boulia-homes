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

const getHomeById = (homeId: string) => {
  if (!homes.value) return null;
  return homes.value.find((h) => h.id === homeId) || null;
};

const getActiveHomeId = () => homes.value?.[activeHome.value]?.id || "";

const getThermostats = (homeId: string) => {
  const home = getHomeById(homeId);
  if (!home) return [];
  return home.locations.flatMap((location) => location.thermostats || []);
};

const getCameras = (homeId: string) => {
  const home = getHomeById(homeId);
  if (!home) return [];
  return home.locations.flatMap((location) => location.cameras || []);
};

const getGarages = (homeId: string) => {
  const home = getHomeById(homeId);
  if (!home) return [];
  return home.locations.flatMap((location) => location.garages || []);
};

const getLocks = (homeId: string) => {
  const home = getHomeById(homeId);
  if (!home) return [];
  return home.locations.flatMap((location) => location.locks || []);
};

const getValves = (homeId: string) => {
  const home = getHomeById(homeId);
  if (!home) return [];
  return home.locations.flatMap((location) => location.waterValves || []);
};

const deviceStore = useDeviceStore();
const { isLoading, homes } = storeToRefs(deviceStore);
const activeHome = ref(0);
const activeThermostats = ref(getThermostats(getActiveHomeId()));
const activeCameras = ref(getCameras(getActiveHomeId()));
const activeGarages = ref(getGarages(getActiveHomeId()));
const activeLocks = ref(getLocks(getActiveHomeId()));
const activeValves = ref(getValves(getActiveHomeId()));

watchEffect(() => {
  if (isLoading.value) return;

  if (homes.value) {
    console.log("homes changed", homes.value);
    const homeId = getActiveHomeId();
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

console.log("device store", isLoading, homes);
console.log("activeLocks", activeLocks.value);
console.log("activeValves", activeValves.value);
</script>

<template>
  <div v-if="isLoading && !homes">
    <VueSpinnerDots size="50" color="white" />
  </div>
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
