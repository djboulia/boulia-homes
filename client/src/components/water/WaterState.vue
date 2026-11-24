<script setup lang="ts">
const props = defineProps<{
  open: boolean;
}>();
</script>

<template>
  <div class="status">
    <fa
      style="height: 100px"
      :icon="['fas', open ? 'tint' : 'tint-slash']"
      size="2x"
    />
    {{ open ? "ON" : "OFF" }}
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
