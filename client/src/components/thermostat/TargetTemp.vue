<script setup lang="ts">
const props = defineProps<{
  temp: string;
}>();
</script>

<template>
  <div class="targetTemp">{{ temp }}</div>
</template>

<style scoped>
.targetTemp {
  font-size: 3rem;
  margin: 10px 10px;
}
</style>
