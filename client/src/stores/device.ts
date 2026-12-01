import { defineStore } from "pinia";
import { ref, computed, watchEffect } from "vue";
import type { GarageData } from "../models/garage";
import type { CameraData } from "../models/camera";
import type { ThermostatData } from "../models/thermostat";
import * as HomeDevices from "../api/homedevices";
import { useAuthStore } from "./auth";
import type { LockData } from "../models/lock";
import type { WaterData } from "../models/water";

type LocationData = {
  id: string;
  name: string;
  cameras?: CameraData[];
  garages?: GarageData[];
  thermostats?: ThermostatData[];
  locks?: LockData[];
  waterValves?: WaterData[];
};

export type HomeData = {
  id: string;
  name: string;
  locations: LocationData[];
};

export const useDeviceStore = defineStore("device", () => {
  // State
  const { accessToken, isAuthenticated, user } = useAuthStore();
  const homes = ref<HomeData[] | null>(null);
  const isLoading = ref(true);
  const intervalId = ref<number | null>(null);

  const authRequired = () => {
    homes.value = null;
    isLoading.value = false;
    useAuthStore().logout(); // Logout on unauthorized error
    if (intervalId.value !== null) {
      clearInterval(intervalId.value);
    }
    window.location.href = "/login"; // hard redirect to login page to clear page state
  };

  const refreshHomesData = async () => {
    if (!user || !isAuthenticated) {
      console.log("User not authenticated, skipping homes fetch");
      authRequired();
      return;
    }

    isLoading.value = true;

    // perform the async operation
    console.log("Fetching homes data...");
    const result = await HomeDevices.homes(accessToken).catch((e) => {
      if (e.status === 401) {
        authRequired();
      }
      return null;
    });

    console.log("Fetched homes data:", result);
    homes.value = result;
    isLoading.value = false;
  };

  watchEffect(async (onCleanup) => {
    console.log("device watchEffect called");

    await refreshHomesData();

    // set a timer to refresh the data every minute
    intervalId.value = setInterval(refreshHomesData, 60 * 1000);

    // cleanup the interval on component unmount
    onCleanup(() => {
      console.log("cleaning up interval");
      if (intervalId.value !== null) {
        clearInterval(intervalId.value);
      }
    });
  });

  // Getters
  const getHomes = computed(() => homes.value);

  return {
    homes,
    getHomes,
    isLoading,
    refreshHomesData,
  };
});
