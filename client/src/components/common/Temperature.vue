<script setup lang="ts">
const props = defineProps<{
  label: string;
  temperature: number;
}>();

const formatTemperature = (temp: number | null) => {
  if (!temp) return "N/A";

  return `${Math.round(temp)}`;
};
</script>

<template>{{ label }}: {{ formatTemperature(temperature) }} °F</template>

<style scoped></style>
