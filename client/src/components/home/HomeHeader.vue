<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../../stores/auth";
import type { HomeData } from "../../stores/device";

const props = defineProps<{
  homes: HomeData[] | null;
}>();

const emit = defineEmits(["onChange"]);

const router = useRouter();

const authStore = useAuthStore();
const activeHome = ref(0);

const onLogout = () => {
  authStore.logout();
  router.push("/login");
};

const onChange = (index: number) => {
  activeHome.value = index;
  emit("onChange", index);
};
</script>

<template>
  <div class="header">
    <div style="display: flex">
      <div v-for="(home, index) in homes" :key="home.id">
        <button
          :class="index === activeHome ? 'outline' : ''"
          role="tab"
          :aria-selected="index === activeHome"
          :aria-controls="'panel-' + index"
          :id="'tab-' + index"
          :tabindex="index"
          @click="onChange(index)"
        >
          {{ home.name }}
        </button>
      </div>
    </div>
    <div>
      <button @click="onLogout">Logout</button>
    </div>
  </div>

  <h2>{{ homes?.[activeHome]?.name }}</h2>
</template>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  gap: 5px;
  margin-bottom: 20px;
}
</style>
