import { defineStore } from "pinia";
import { ref, computed } from "vue";
import * as HomeDevices from "~/api/homedevices";

type UserData = {
  name: string;
  username: string;
  access_token: string;
};

export const useAuthStore = defineStore("auth", () => {
  // State
  const userData = localStorage.getItem("user");
  const user = ref<UserData | null>(userData ? JSON.parse(userData) : null);
  const loginRoute = ref<string>("/login"); // Default login route

  // Getters
  const isAuthenticated = computed(() => !!user.value);
  const userName = computed(() => user.value?.name || "");
  const accessToken = computed(() => user.value?.access_token || "");

  // Actions
  function setUser(newUser: UserData | null) {
    user.value = newUser;
    if (newUser) {
      localStorage.setItem("user", JSON.stringify(newUser)); // Persist to local storage
    } else {
      localStorage.removeItem("user");
    }
  }

  async function login(username: string, password: string) {
    setUser(null); // Clear any existing user data before login attempt

    const result = await HomeDevices.login(username, password).catch(() => {
      return null;
    });

    if (result) {
      const userData: UserData = {
        name: result?.name || "",
        username: result?.username || "",
        access_token: result?.access_token || "",
      };
      setUser(userData);
    }

    return result;
  }

  function logout() {
    setUser(null);
  }

  return {
    user,
    userName,
    accessToken,
    loginRoute,
    isAuthenticated,
    login,
    logout,
  };
});
