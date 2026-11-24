<script setup lang="ts">
import { ref, watchEffect } from "vue";
import GroupCard from "../common/GroupCard.vue";
import Camera from "./Camera.vue";
import type { CameraData } from "../../models/camera";
import { setArmState, setMotionState } from "../../api/camera";

const props = defineProps<{
  cameras: CameraData[];
}>();
const isLoading = ref(false);

const getArmedStatus = () => {
  return props.cameras.every((c) => c.armed);
};

const getNetworkSortedCameras = () => {
  return [...props.cameras].sort((a, b) =>
    a.networkId < b.networkId ? 1 : -1,
  );
};

const armed = ref(getArmedStatus());

watchEffect(() => {
  const currentArmedStatus = getArmedStatus();
  if (currentArmedStatus !== armed.value) {
    console.log("armed status changed to", currentArmedStatus);
    armed.value = currentArmedStatus;
  }
});

const onToggle = async (camera: CameraData, value: boolean) => {
  // when a camera is armged/disarmed, we actually take the action on the ntework
  // the camera is a part of.  therefore all cameras on the same network will be affected.
  const networkId = camera.networkId;
  await setArmState(networkId, value);

  // update status for all camereas on this network
  props.cameras
    .filter((c) => c.networkId === networkId)
    .forEach((c) => (c.armed = value));
};

const onToggleAll = async () => {
  const value = !armed.value;
  console.log("Toggling all cameras to armed status:", value);
  isLoading.value = true;

  // arm/disarm status is controlled at the ntwork level, so multiple
  // cameras can be on the same netowrk. filter only unique network ids
  const uniqueNetworkIds = Array.from(
    new Set(props.cameras.map((c) => c.networkId)),
  );

  try {
    console.log("Unique network IDs to toggle:", uniqueNetworkIds);

    for (const id of uniqueNetworkIds) {
      await setArmState(id, value);

      // update status for all camereas on this network
      props.cameras
        .filter((c) => c.networkId === id)
        .forEach((c) => (c.armed = value));
    }
    armed.value = getArmedStatus();
  } catch (error) {
    console.error("Failed to toggle cameras:", error);
  }
  isLoading.value = false;
};

const onToggleMotion = async (camera: CameraData) => {
  const motionEnabled = !camera.motionEnabled;
  await setMotionState(camera.deviceId, motionEnabled);
  camera.motionEnabled = motionEnabled;
};
</script>

<template>
  <div v-if="cameras.length > 0">
    <GroupCard
      :title="'Cameras'"
      :open="false"
      :options="{ on: 'Armed', off: 'Disarmed', value: armed }"
      :loading="isLoading"
      @toggleValue="onToggleAll"
    >
      <div
        v-for="camera in getNetworkSortedCameras()"
        @click="onToggle(camera, !camera.armed)"
        :key="camera.deviceId"
      >
        <Camera :camera="camera" @toggleMotion="onToggleMotion(camera)" />
      </div>
    </GroupCard>
  </div>
</template>

<style scoped></style>
