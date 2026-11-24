<script setup lang="ts">
import { useAuthStore } from "../stores/auth";
import { useRouter } from "vue-router";

const router = useRouter();

// methods
const authStore = useAuthStore();

const onLogout = async () => {
  authStore.logout();
  router.push("/");
};
</script>

<template>
  <h2>Homes Logout</h2>
  <div>
    <button @click="onLogout">Logout</button>
  </div>
</template>
