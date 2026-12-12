<script setup lang="ts">
const props = defineProps<{
  title: string;
  options: {
    on: string;
    off: string;
    value: boolean;
  };
  open: boolean;
}>();

const emit = defineEmits(["toggleValue", "toggleOpen"]);

const toggle = (value: any) => {
  emit("toggleValue", value);
};
</script>

<template>
  <div class="header">
    <div class="title">{{ title }}</div>
    <div class="toggleItem">
      <div>{{ options.value ? options.on : options.off }}</div>
      <input
        type="checkbox"
        role="switch"
        :checked="options.value"
        @change="toggle"
      />
    </div>
    <div>
      <fa
        class="toggleOpen"
        :icon="open ? 'caret-up' : 'caret-down'"
        size="lg"
        @click="emit('toggleOpen')"
      />
    </div>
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
  width: 120px;
  min-width: 120px;
  text-align: left;
}

.toggleItem {
  width: 160px;
  min-width: 120px;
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
  padding-left: 20px;
}

.toggleOpen:hover {
  color: white;
}
</style>
