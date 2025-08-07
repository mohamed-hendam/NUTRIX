import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import "./style.css";

// pinia config
import { createPinia } from "pinia";

// mitt
import mitt from "mitt";
const emitter = mitt();

// Vuetify
import "vuetify/styles";
import { createVuetify } from "vuetify";
import * as components from "vuetify/components";
import * as directives from "vuetify/directives";
import "@mdi/font/css/materialdesignicons.css";
import { VNumberInput } from "vuetify/labs/VNumberInput";

//  Vue 3 Toastify
import Vue3Toastify from "vue3-toastify";
import "vue3-toastify/dist/index.css";

// Components
const vuetify = createVuetify({
  components: {
    ...components,
    VNumberInput,
  },
  directives,
});

createApp(App)
  .provide("emitter", emitter)
  .use(router)
  .use(createPinia())
  .use(vuetify)
  .use(Vue3Toastify, {
    autoClose: 3000,
    position: "top-right",
    theme: "light",
  })
  .mount("#app");
