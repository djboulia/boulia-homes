<script setup lang="ts">
const props = defineProps<{
  percentage: number;
}>();
</script>

<template>
  <div>
    <div class="battery">
      <fa
        :icon="
          percentage > 50
            ? 'battery-three-quarters'
            : percentage > 20
              ? 'battery-half'
              : 'battery-quarter'
        "
      />
      <span
        :class="percentage > 50 ? 'high' : percentage > 20 ? 'medium' : 'low'"
        >{{ percentage }}%</span
      >
    </div>
  </div>
</template>

<style scoped>
.battery {
  display: flex;
  gap: 10px;
  justify-content: center;
  align-items: center;
  font-size: 0.75rem;
  margin: 5px 5px;
}
.high {
  color: green;
}
.medium {
  color: orange;
}
.low {
  color: red;
}
</style>
