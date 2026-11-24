import { createWebHistory, createRouter } from "vue-router";
import Home from "../components/Home.vue";
import Login from "../components/Login.vue";
import Logout from "../components/Logout.vue";
import { useAuthStore } from "../stores/auth";

const routes = [
  // Protected routes
  {
    path: "/",
    name: "Home",
    component: Home,
    meta: { requiresAuth: true },
  },
  // Public routes
  { path: "/login", name: "Login", component: Login },
  { path: "/logout", name: "Logout", component: Logout },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL), // Use HTML5 history mode
  routes,
});

router.beforeEach(async (to) => {
  const authStore = useAuthStore();

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    // Redirect to login page
    return { name: "Login", query: { redirect: to.fullPath } };
  }
});

export default router;
