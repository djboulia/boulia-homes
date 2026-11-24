import { createApp } from "vue";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import "@picocss/pico/css/pico.min.css";
import "./style.css";
import App from "./App.vue";
import { createPinia } from "pinia";
import router from "./router";
import { library } from "@fortawesome/fontawesome-svg-core";
import { fas } from "@fortawesome/free-solid-svg-icons";
import { VueSpinnersPlugin } from "vue3-spinners";

library.add(fas);

const app = createApp(App);
app.use(createPinia());
app.use(router);
app.use(VueSpinnersPlugin);
app.component("fa", FontAwesomeIcon);
app.mount("#app");
