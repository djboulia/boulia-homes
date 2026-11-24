<script setup lang="ts">
defineProps<{
  name: string;
}>();
</script>

<template>
  <div class="container">
    <div class="name">{{ name }}</div>
  </div>
</template>

<style scoped>
.container {
  margin-top: 10px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
}

.name {
  font-size: 0.75rem;
}

.spacer {
  margin: 10px 10px;
  width: 50px;
}
</style>
