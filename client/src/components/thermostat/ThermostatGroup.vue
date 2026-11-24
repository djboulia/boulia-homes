<script setup lang="ts">
import { ref, watchEffect } from "vue";
import GroupCard from "../common/GroupCard.vue";
import Thermostat from "./Thermostat.vue";
import type { ThermostatData } from "../../models/thermostat";
import {
  setEcoMode,
  setMode,
  setHeatTemperature,
  setCoolTemperature,
} from "~/api/themostat.ts";
import { useDeviceStore } from "~/stores/device.ts";

const props = defineProps<{
  thermostats: ThermostatData[];
}>();
const { refreshHomesData } = useDeviceStore();

const isLoading = ref(false);

const getAwayStatus = () => {
  // if a thermostat is OFF or ECO, we consider the home to be in "away" mode
  return props.thermostats.every((t) => t.mode === "OFF" || t.eco);
};

const away = ref(getAwayStatus());

watchEffect(() => {
  const currentAwayStatus = getAwayStatus();
  if (currentAwayStatus !== away.value) {
    console.log("away status changed to", currentAwayStatus);
    away.value = currentAwayStatus;
  }
});

// debounce temperature updates to avoid rapid consecutive API calls
let tempUpdateTimeout: ReturnType<typeof setTimeout> | null = null;

const handleTempUpdate = async (
  thermostat: ThermostatData,
  targetTemperature: number,
) => {
  if (thermostat.mode === "HEAT") {
    const result = await setHeatTemperature(
      thermostat.deviceId,
      targetTemperature,
    ).catch((error) => {
      console.error("Failed to set heat temperature:", error);
      return null;
    });
    return result ? targetTemperature : null;
  } else if (thermostat.mode === "COOL") {
    const result = await setCoolTemperature(
      thermostat.deviceId,
      targetTemperature,
    ).catch((error) => {
      console.error("Failed to set cool temperature:", error);
      return null;
    });
    return result ? targetTemperature : null;
  } else {
    console.error(
      "Cannot change temperature for thermostat in mode:",
      thermostat.mode,
    );

    return null;
  }
};

const debounceTempUpdate = (
  thermostat: ThermostatData,
  targetTemperature: number,
) => {
  return new Promise<number | null>((resolve) => {
    if (tempUpdateTimeout) {
      console.log(
        "Debouncing temperature update for thermostat:",
        thermostat.deviceId,
      );
      clearTimeout(tempUpdateTimeout);
    }

    console.log(
      "Scheduling temperature update for thermostat:",
      thermostat.deviceId,
      "with target temperature:",
      targetTemperature,
    );
    tempUpdateTimeout = setTimeout(async () => {
      const result = await handleTempUpdate(thermostat, targetTemperature);
      if (result !== null) {
        thermostat.targetTemperature = result;
      }

      resolve(result);
    }, 1000);
  });
};

const onTemperatureChange = async (
  thermostat: ThermostatData,
  temperature: number,
) => {
  if (!thermostat.targetTemperature) {
    console.error(
      "Cannot change temperature for thermostat because target temperature is not set",
    );
    return;
  }

  await debounceTempUpdate(thermostat, temperature);
};

const onModeChange = async (thermostat: ThermostatData, mode: string) => {
  if (mode === "ECO") {
    await setEcoMode(thermostat.deviceId, true);
  } else if (mode === "HEAT" || mode === "COOL" || mode === "OFF") {
    await setMode(thermostat.deviceId, mode);
  }

  // force a refresh of the homes data after setting the eco mode
  setTimeout(() => {
    refreshHomesData();
    isLoading.value = false;
  }, 1000);
};

const onToggleAll = async () => {
  const value = !away.value;
  console.log("Toggling all thermostats to away mode:", value);
  isLoading.value = true;

  try {
    for (const thermostat of props.thermostats) {
      // if the thermostat is not OFF, we toggle its eco mode
      if (thermostat.mode !== "OFF") {
        await setEcoMode(thermostat.deviceId, value);
      }
    }
    away.value = !getAwayStatus();

    // force a refresh of the homes data after setting the eco mode
    setTimeout(() => {
      refreshHomesData();
      isLoading.value = false;
    }, 1000);
  } catch (error) {
    console.error("Failed to toggle thermostats:", error);
  }
};
</script>

<template>
  <div v-if="thermostats.length > 0">
    <GroupCard
      :title="'Thermostats'"
      :open="false"
      :options="{ on: 'Away', off: 'Home', value: away }"
      :loading="isLoading"
      @toggleValue="onToggleAll"
    >
      <div v-for="thermostat in thermostats" :key="thermostat.deviceId">
        <Thermostat
          :thermostat="thermostat"
          @onTemperatureChange="
            (temperature) => onTemperatureChange(thermostat, temperature)
          "
          @onModeChange="(mode) => onModeChange(thermostat, mode)"
        />
      </div>
    </GroupCard>
  </div>
</template>

<style scoped></style>
