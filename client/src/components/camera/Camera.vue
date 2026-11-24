<script setup lang="ts">
import type { CameraData } from "../../models/camera";
import Title from "../common/Title.vue";
import CameraState from "./CameraState.vue";
import Temperature from "../common/Temperature.vue";

const props = defineProps<{
  camera: CameraData;
}>();

const emit = defineEmits(["onClick", "toggleMotion"]);

const onClick = () => {
  emit("onClick");
};
</script>

<template>
  <div class="card" @click="onClick">
    <div class="camera">
      <div class="header">
        <div v-if="camera.armed" style="width: 60px"></div>
        <Title :name="camera.name" />
        <fa
          v-if="camera.armed"
          :class="camera.motionEnabled ? 'active' : 'inactive'"
          :icon="['fas', 'person-walking-arrow-right']"
          @click.stop.prevent="emit('toggleMotion')"
        />
      </div>

      <CameraState :armed="camera.armed" />
      <Title :name="`(${camera.networkName})`" />

      <div class="temnperature">
        <Temperature label="Temperature" :temperature="camera.temperature" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.camera {
  width: 300px;
  border-radius: 20px;
  border: 1px solid #ffffff;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.active {
  padding: 10px 20px;
  color: var(--pico-primary-background);
  cursor: pointer;
}

.inactive {
  padding: 10px 10px;
  color: white;
  cursor: pointer;
}

.temnperature {
  font-size: 0.75rem;
  margin: 10px;
}
</style>
