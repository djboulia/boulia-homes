<script setup lang="ts">
import type { ThermostatData } from "../../models/thermostat";

defineProps<{
  thermostat: ThermostatData;
}>();
</script>

<template>
  <div
    v-if="!thermostat.eco && thermostat.mode !== 'OFF'"
    :class="
      thermostat.status !== 'OFF'
        ? 'mode'
        : thermostat.mode === 'COOL'
          ? 'mode cool-mode'
          : 'mode heat-mode'
    "
  >
    {{ thermostat.status !== "OFF" ? thermostat.status : thermostat.mode }}
    <fa icon="snowflake" v-if="thermostat.mode === 'COOL'" />
    <fa icon="fire" v-else-if="thermostat.mode === 'HEAT'" />
  </div>
  <div v-else class="mode">&nbsp;</div>
</template>

<style scoped>
.mode {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-size: 0.75rem;
  width: 60px;
  text-transform: uppercase;
}
.cool-mode {
  color: var(--cooling-color);
}
.heat-mode {
  color: var(--heating-color);
}
</style>
