<script setup lang="ts">
const props = defineProps<{
  locked: boolean | null;
}>();
</script>

<template>
  <div class="status">
    <fa
      style="height: 100px"
      :icon="['fas', locked === null ? 'question' : locked ? 'lock' : 'unlock']"
      size="2x"
    />
    <span
      :style="{
        color: locked === null ? 'orange' : locked ? '#0172ad' : 'white',
      }"
    >
      {{ locked === null ? "UNKNOWN" : locked ? "LOCKED" : "UNLOCKED" }}
    </span>
  </div>
</template>

<style scoped>
.status {
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  margin: 10px 10px;
}
</style>
