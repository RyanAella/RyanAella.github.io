import { createApp } from "vue";
import "boxicons/css/boxicons.min.css";
import "../style.css";
import App from "./App.vue";
import router from "./router/index.js";

const app = createApp(App);
app.use(router);
app.mount("#app");
