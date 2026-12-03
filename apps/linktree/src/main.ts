import "@fontsource-variable/plus-jakarta-sans/wght.css";
import "@fontsource-variable/plus-jakarta-sans/wght-italic.css";
import "./styles/global.scss";

import { createApp } from "vue";

import App from "./App.vue";
import i18n from "./i18n";

createApp(App).use(i18n).mount("#app");
