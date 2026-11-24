<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";

export interface DropdownItem {
  label: string;
  value: string | number;
}

interface Props {
  items: DropdownItem[];
}

const props = defineProps<Props>();

const emit = defineEmits<{
  (e: "select", item: DropdownItem): void;
}>();

const isOpen = ref<boolean>(false);
const dropdownRef = ref<HTMLElement | null>(null);

function toggle(): void {
  isOpen.value = !isOpen.value;
}

function selectItem(item: DropdownItem): void {
  emit("select", item);
  isOpen.value = false;
}

function handleClickOutside(event: MouseEvent): void {
  const target = event.target as Node | null;
  if (dropdownRef.value && target && !dropdownRef.value.contains(target)) {
    isOpen.value = false;
  }
}

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleClickOutside);
});
</script>

<template>
  <div ref="dropdownRef" class="dropdown">
    <fa
      class="toggleOpen"
      :icon="['fas', 'ellipsis-vertical']"
      tabindex="0"
      aria-label="More options"
      @click="toggle"
      @keydown.enter.prevent="toggle"
      @keydown.space.prevent="toggle"
    />

    <div v-if="isOpen" class="dropdown-menu">
      <div
        v-for="item in props.items"
        :key="item.value"
        class="dropdown-item"
        @click="selectItem(item)"
      >
        {{ item.label }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.dropdown {
  position: relative;
  display: inline-block;
}

.toggleOpen {
  padding: 10px 10px;
  color: var(--pico-primary-background);
  cursor: pointer;
}

.dropdown-trigger:hover {
  background-color: #f1f5f9;
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  right: 0;
  z-index: 1000;
  min-width: 150px;
  margin-top: 4px;
  padding: 4px 0;
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}

.dropdown-item {
  padding: 8px 14px;
  font-size: 14px;
  color: #1e293b;
  cursor: pointer;
  user-select: none;
}

.dropdown-item:hover {
  background-color: #f1f5f9;
}
</style>
