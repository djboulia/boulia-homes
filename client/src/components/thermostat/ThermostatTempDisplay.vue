<script setup lang="ts">
import type { ThermostatData } from "../../models/thermostat.ts";
import TargetTemp from "./TargetTemp.vue";
import Temperature from "../common/Temperature.vue";
import ThermostatMode from "./ThermostatMode.vue";
import { formatTemperature } from "../../models/thermostat.ts";
import { ref } from "vue";

const props = defineProps<{
  thermostat: ThermostatData;
}>();
console.log("Thermostat component loaded", props.thermostat);

const temperature = ref(props.thermostat.targetTemperature);

const emit = defineEmits(["onTemperatureChange"]);

const onClickDecrease = () => {
  if (props.thermostat.mode === "OFF") {
    console.log("Thermostat is in OFF mode, ignoring click");
    return;
  }

  if (!temperature.value) {
    console.log("Temperature is not set, ignoring click");
    return;
  }

  temperature.value = temperature.value - 1;
  emit("onTemperatureChange", temperature.value);
};

const onClickIncrease = () => {
  if (props.thermostat.mode === "OFF") {
    console.log("Thermostat is in OFF mode, ignoring click");
    return;
  }

  if (!temperature.value) {
    console.log("Temperature is not set, ignoring click");
    return;
  }

  temperature.value = temperature.value + 1;
  emit("onTemperatureChange", temperature.value);
};
</script>

<template>
  <div class="container">
    <div class="adjust" @click="onClickDecrease">-</div>

    <div class="main">
      <TargetTemp :temp="formatTemperature(thermostat.targetTemperature)" />
    </div>

    <div class="adjust" @click="onClickIncrease">+</div>
  </div>

  <div class="current">
    <ThermostatMode :thermostat="thermostat" />
    <Temperature label="Current" :temperature="thermostat.temperature" />
  </div>
</template>

<style scoped>
.container {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
}

.main {
  display: block;
}

.current {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  margin: 10px 10px;
}

.adjust {
  font-size: 3rem;
  cursor: pointer;
  user-select: none;
  touch-action: manipulation;
}
</style>
