<script setup lang="ts">
import type { ThermostatData } from "../../models/thermostat";
import TargetTemp from "./TargetTemp.vue";
import Temperature from "../common/Temperature.vue";
import { formatTemperature } from "../../models/thermostat";

const props = defineProps<{
  thermostat: ThermostatData;
}>();
console.log("Thermostat component loaded", props.thermostat);
</script>

<template>
  <div class="eco">
    <div class="ecoTemp">
      <div>Min</div>
      <div>{{ formatTemperature(thermostat.ecoHeat) }}</div>
    </div>
    <TargetTemp temp="ECO" />
    <div class="ecoTemp">
      <div>Max</div>
      <div>{{ formatTemperature(thermostat.ecoCool) }}</div>
    </div>
  </div>

  <div class="current">
    <Temperature label="Current" :temperature="thermostat.temperature" />
  </div>
</template>

<style scoped>
.ecoTemp {
  display: flex;
  flex-direction: column;
  font-size: 0.75rem;
  align-items: center;
  justify-content: center;
}
.eco {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
}
.current {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  margin: 10px 10px;
}
</style>
