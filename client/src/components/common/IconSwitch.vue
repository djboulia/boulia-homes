<script setup lang="ts">
const props = defineProps({
  modelValue: Boolean,
});

const emit = defineEmits(["update:modelValue"]);

const toggle = () => {
  emit("update:modelValue", !props.modelValue);
};
</script>

<template>
  <span
    class="toggle-wrapper"
    role="checkbox"
    :aria-checked="modelValue"
    tabindex="0"
    @click="toggle"
    @keydown.space.prevent="toggle"
  >
    <span class="toggle-background" :class="{ 'toggle-checked': modelValue }" />
    <span class="toggle-indicator" :class="{ 'toggle-checked': modelValue }">
      <!-- Your Icons Go Here -->
      <span v-if="modelValue" class="icon-on">🌞</span>
      <span v-else class="icon-off">🌙</span>
    </span>
  </span>
</template>

<style scoped>
.toggle-wrapper {
  display: inline-block;
  cursor: pointer;
  /* Adjust size as needed */
  width: 60px;
  height: 30px;
  position: relative;
  transition: opacity 0.3s;
}

.toggle-background {
  background-color: #ccc;
  border-radius: 9999px;
  height: 100%;
  width: 100%;
  left: 0px;
  position: absolute;
  transition: background-color 0.3s;
}

.toggle-background.toggle-checked {
  background-color: #48bb78; /* Green when checked */
}

.toggle-indicator {
  background-color: #fff;
  border-radius: 100%;
  height: 24px;
  width: 24px;
  position: absolute;
  top: 3px;
  left: 3px;
  transition: transform 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow:
    0 1px 3px 0 rgba(0, 0, 0, 0.1),
    0 1px 2px 0 rgba(0, 0, 0, 0.06);
}

.toggle-indicator.toggle-checked {
  transform: translateX(30px); /* Move to the right when checked */
}

/* Style for the icons */
.icon-on,
.icon-off {
  font-size: 14px;
}
</style>
