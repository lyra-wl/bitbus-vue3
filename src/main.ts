import { createApp } from "vue";
import App from "./App.vue";
import { getSavedLocale, i18n } from "./i18n";
import "./style.css";

document.documentElement.lang =
	getSavedLocale() === "zh-CN" ? "zh-CN" : "en";
document.title = String(i18n.global.t("meta.title"));

createApp(App).use(i18n).mount("#app");
