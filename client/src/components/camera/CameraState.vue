<script setup lang="ts">
const props = defineProps<{
  armed: boolean;
}>();
</script>

<template>
  <div class="status">
    <fa
      style="height: 100px"
      :icon="['fas', armed ? 'video' : 'video-slash']"
      size="2x"
    />

    <span :style="{ color: armed ? '#0172ad' : 'white' }">
      {{ armed ? "ARMED" : "DISARMED" }}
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
  cursor: pointer;
}
</style>
