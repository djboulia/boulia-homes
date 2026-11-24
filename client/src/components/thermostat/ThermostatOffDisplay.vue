<script setup lang="ts">
import type { ThermostatData } from "../../models/thermostat.ts";
import TargetTemp from "./TargetTemp.vue";
import Temperature from "../common/Temperature.vue";

const props = defineProps<{
  thermostat: ThermostatData;
}>();
console.log("Thermostat component loaded", props.thermostat);
</script>

<template>
  <TargetTemp temp="OFF" />

  <div class="current">
    <Temperature label="Current" :temperature="thermostat.temperature" />
  </div>
</template>

<style scoped>
.current {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  margin: 10px 10px;
}
</style>
