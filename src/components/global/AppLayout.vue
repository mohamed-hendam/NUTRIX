<template>
  <div class="layout">
    <v-layout class="position-relative">
      <ResponsiveDrawer />
      <v-main :style="`padding-top:${windowWidth <= 990 ? '57px' : '135px'} `">
        <slot></slot>
      </v-main>
      <AppNav v-show="windowWidth > 990" />
      <ResponsiveNav v-show="windowWidth <= 990" />
      <FixedNav v-show="windowWidth > 990" />
      <AppFooter />
    </v-layout>
  </div>
</template>
<script setup>
import AppNav from "./AppNav.vue";
import ResponsiveNav from "./ResponsiveNav.vue";
import ResponsiveDrawer from "./ResponsiveDrawer.vue";
import FixedNav from "./FixedNav1.vue";
import AppFooter from "./AppFooter.vue";
import { onMounted, ref } from "vue";

const windowWidth = ref(0);
onMounted(() => {
  windowWidth.value = window.innerWidth;
  window.onresize = () => {
    windowWidth.value = window.innerWidth;
  };
});
</script>
