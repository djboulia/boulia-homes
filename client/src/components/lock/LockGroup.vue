<script setup lang="ts">
import { ref, watchEffect } from "vue";
import GroupCard from "../common/GroupCard.vue";
import Lock from "./Lock.vue";
import type { LockData } from "../../models/lock";
import { setLockState } from "~/api/lock.ts";

const props = defineProps<{
  locks: LockData[];
}>();

const getLockedStatus = () => {
  if (props.locks.every((g) => g.locked)) return true;
  if (props.locks.every((g) => !g.locked)) return false;
  return null; // Mixed locked and unlocked states
};

const isLoading = ref(false);
const locked = ref(getLockedStatus());

watchEffect(() => {
  const currentLockedStatus = getLockedStatus();
  if (currentLockedStatus !== locked.value) {
    console.log("locked status changed to", currentLockedStatus);
    locked.value = currentLockedStatus;
  }
});

const onToggle = async (lock: LockData, locked: boolean) => {
  console.log(
    `Toggling lock ${lock.name} to ${locked ? "locked" : "unlocked"}`,
  );

  isLoading.value = true;
  try {
    await setLockState(lock.deviceId, locked);
    lock.locked = locked; // Update local state after successful API call
  } catch (error) {
    console.error("Failed to toggle garage:", error);
  } finally {
    isLoading.value = false;
  }
};

const onToggleAll = async () => {
  const value = !locked.value;
  try {
    for (const lock of props.locks) {
      await onToggle(lock, value);
    }
    locked.value = getLockedStatus();
  } catch (error) {
    console.error("Failed to toggle garage:", error);
  }
};
</script>

<template>
  <div v-if="locks.length > 0">
    <GroupCard
      :title="'Locks'"
      :open="false"
      :options="{
        on: 'Locked',
        off: locked === null ? 'Mixed' : 'Unlocked',
        value: locked ?? false,
      }"
      :loading="isLoading"
      @toggleValue="onToggleAll"
    >
      <div v-for="lock in locks" :key="lock.deviceId">
        <Lock :lock="lock" @onClick="onToggle(lock, !lock.locked)" />
      </div>
    </GroupCard>
  </div>
</template>

<style scoped></style>
