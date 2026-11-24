<script setup lang="ts">
import Title from "../common/Title.vue";
import type { LockData } from "../../models/lock";
import BatteryLevel from "./BatteryLevel.vue";
import LockState from "./LockState.vue";

const props = defineProps<{
  lock: LockData;
}>();

const emit = defineEmits(["onClick"]);

const onClick = () => {
  // if the lock is in an unknown state, don't allow clicking
  if (props.lock.locked === null) {
    console.log("Lock is in an unknown state, ignoring click");
    return;
  }

  emit("onClick");
};
</script>

<template>
  <div class="card" @click="onClick">
    <div class="lock">
      <Title :name="lock.name" />
      <LockState :locked="lock.locked" />
      <BatteryLevel :percentage="lock.batteryLevel" />
    </div>
  </div>
</template>

<style scoped>
.lock {
  width: 300px;
  border-radius: 20px;
  border: 1px solid #ffffff;
  cursor: pointer;
}
</style>
