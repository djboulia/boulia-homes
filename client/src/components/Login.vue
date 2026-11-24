<script setup lang="ts">
import { useAuthStore } from "../stores/auth";
import { ref } from "vue";
import StatusMessage from "./common/StatusMessage.vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const username = ref("");
const password = ref("");
const loggedIn = ref(false);
const loginError = ref("");

// methods
const authStore = useAuthStore();

const onLogin = async () => {
  // clear any previous error state
  loginError.value = "";

  const payload = {
    username: username.value,
    password: password.value,
  };

  console.log("Login payload:", payload);

  const result = await authStore.login(username.value, password.value);

  console.log("Login result:", result);
  if (!result) {
    loginError.value =
      "Login failed. Please check your credentials and try again.";
  }

  loggedIn.value = authStore.isAuthenticated;
  if (authStore.isAuthenticated) {
    console.log("Login successful: ", authStore.userName);
    const redirectPath = route.query.redirect || "/";
    router.push(redirectPath as string);
  }
};
</script>

<template>
  <h2>Homes Login</h2>
  <StatusMessage v-if="loginError" :message="loginError" type="error" />
  <div>
    <input type="text" v-model="username" placeholder="Username" />
    <input type="password" v-model="password" placeholder="Password" />
    <button @click="onLogin" :disabled="!username || !password">Login</button>
  </div>
</template>
