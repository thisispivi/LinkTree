import "@fontsource-variable/plus-jakarta-sans/wght.css";
import "@fontsource-variable/plus-jakarta-sans/wght-italic.css";
import "./styles/global.scss";

import { createApp } from "vue";

import { Home } from "./components/pages";
import i18n from "./i18n";

createApp(Home).use(i18n).mount("#app");
