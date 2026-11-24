<script setup lang="ts">
const props = defineProps<{
  title: string;
  open: boolean;
}>();

const emit = defineEmits(["toggleOpen"]);
</script>

<template>
  <div class="header">
    <div class="title">{{ title }}</div>
    <div class="toggleItem">
      <VueSpinnerDots size="50" color="white" />
    </div>
    <fa
      class="toggleOpen"
      :icon="open ? 'caret-up' : 'caret-down'"
      @click="emit('toggleOpen')"
    />
  </div>
</template>

<style scoped>
.header {
  width: 100%;
  padding: 10px 20px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
}

.title {
  width: 150px;
  min-width: 150px;
  text-align: left;
}

.toggleItem {
  width: 160px;
  display: flex;
  gap: 10px;
  font-size: 0.75rem;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
}

.toggleOpen {
  color: var(--pico-primary-background);
  cursor: pointer;
}

.toggleOpen:hover {
  color: white;
}
</style>
