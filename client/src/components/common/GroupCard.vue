<script setup lang="ts">
import Header from "./Header.vue";
import { ref } from "vue";
import HeaderLoading from "./HeaderLoading.vue";

const props = defineProps<{
  title: string;
  options: {
    on: string;
    off: string;
    value: boolean;
  };
  loading: boolean;
  open: boolean; // initial open state of the section
}>();

const sectionOpen = ref(props.open);

const emit = defineEmits(["toggleValue"]);

const toggle = (e: Event) => {
  const target = e.target as HTMLInputElement;
  emit("toggleValue", target.checked);
};

const toggleOpen = () => {
  sectionOpen.value = !sectionOpen.value;
};
</script>

<template>
  <div class="cardBody">
    <div v-if="loading">
      <HeaderLoading
        :title="title"
        :open="sectionOpen"
        @toggleOpen="toggleOpen"
      />
    </div>

    <div v-else>
      <Header
        :title="title"
        :options="options"
        :open="sectionOpen"
        @toggleValue="toggle"
        @toggleOpen="toggleOpen"
      />
    </div>
    <div :class="['sectionBody', { hideSectionBody: !sectionOpen }]">
      <slot></slot>
    </div>
  </div>
</template>

<style scoped>
.cardBody {
  border-radius: 5px;
  background-color: #101010;
  color: #ffffff;
  margin-top: 10px;
}

.sectionBody {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  transition: all 0.3s ease;
}

.hideSectionBody {
  display: none;
}
</style>
