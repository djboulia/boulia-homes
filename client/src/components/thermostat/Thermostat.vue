<script setup lang="ts">
import Title from "../common/Title.vue";
import ThermostatTempDisplay from "./ThermostatTempDisplay.vue";
import ThermostatEcoDisplay from "./ThermostatEcoDisplay.vue";
import ThermostatOffDisplay from "./ThermostatOffDisplay.vue";
import type { ThermostatData } from "~/models/thermostat.ts";
import DropDownMenu from "../common/DropDownMenu.vue";
import { ref, watchEffect } from "vue";

type ThermostatMode = "OFF" | "ECO" | "HEAT" | "COOL";

const currentMode = (thermostat: ThermostatData): ThermostatMode => {
  return thermostat.mode === "OFF"
    ? "OFF"
    : thermostat.eco
      ? "ECO"
      : thermostat.mode === "HEAT"
        ? "HEAT"
        : "COOL";
};

const validNextModes = (currentMod: ThermostatMode) => {
  switch (currentMod) {
    case "OFF":
      return [
        { label: "HEAT", value: "HEAT" },
        { label: "COOL", value: "COOL" },
      ];
    case "ECO":
      return [
        { label: "HEAT", value: "HEAT" },
        { label: "COOL", value: "COOL" },
        { label: "OFF", value: "OFF" },
      ];
    case "HEAT":
      return [
        { label: "COOL", value: "COOL" },
        { label: "ECO", value: "ECO" },
        { label: "OFF", value: "OFF" },
      ];
    default:
      return [
        { label: "HEAT", value: "HEAT" },
        { label: "ECO", value: "ECO" },
        { label: "OFF", value: "OFF" },
      ];
  }
};

const getThermostatMode = (thermostat: ThermostatData) => {
  const mode = currentMode(thermostat);
  return validNextModes(mode);
};

const props = defineProps<{
  thermostat: ThermostatData;
}>();
const emit = defineEmits(["onTemperatureChange", "onModeChange"]);

const onTemperatureChange = (temperature: number) => {
  emit("onTemperatureChange", temperature);
};

const onSelect = (item: { label: string; value: string | number }) => {
  console.log("Selected item:", item);

  emit("onModeChange", item.value);
};

console.log("Thermostat status:", props.thermostat.status);

const items = ref(getThermostatMode(props.thermostat));

watchEffect(() => {
  console.log(
    "Thermostat mode items updated:",
    getThermostatMode(props.thermostat),
  );
  items.value = getThermostatMode(props.thermostat);
});

console.log("Thermostat mode items:", items.value);
console.log("Thermostat component loaded", props.thermostat);
</script>

<template>
  <div class="card">
    <div
      :class="
        thermostat.status === 'HEATING'
          ? 'thermostat heating'
          : thermostat.status === 'COOLING'
            ? 'thermostat cooling'
            : 'thermostat'
      "
    >
      <div class="title">
        <div class="spacer" />
        <Title :name="thermostat.name" />
        <DropDownMenu :items="items" @select="onSelect" />
      </div>
      <div v-if="thermostat.eco">
        <ThermostatEcoDisplay :thermostat="thermostat" />
      </div>
      <div v-else-if="thermostat.mode === 'OFF'">
        <ThermostatOffDisplay :thermostat="thermostat" />
      </div>
      <div v-else>
        <ThermostatTempDisplay
          :thermostat="thermostat"
          @onTemperatureChange="
            (temperature) => onTemperatureChange(temperature)
          "
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.thermostat {
  width: 300px;
  border-radius: 20px;
  border: 1px solid #ffffff;
}
.heating {
  background-color: var(--heating-color);
}
.cooling {
  background-color: var(--cooling-color);
}
.name {
  font-size: 0.75rem;
  margin: 10px 10px;
}
.title {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.spacer {
  width: 46px;
}
</style>
