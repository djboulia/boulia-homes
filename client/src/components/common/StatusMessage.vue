<script setup lang="ts">
defineProps<{
  message: string;
  type?: "info" | "success" | "error";
}>();
</script>

<template>
  <div v-if="message" class="status-message" :class="type">
    {{ message }}
  </div>
</template>

<style scoped>
.status-message {
  padding: 1em;
  border-radius: 4px;
  margin: 1em 0;
  font-weight: bold;
}
.status-message.info {
  background-color: #d9edf7;
  color: #31708f;
}
.status-message.success {
  background-color: #dff0d8;
  color: #3c763d;
}
.status-message.error {
  background-color: #f2dede;
  color: #a94442;
}
</style>
