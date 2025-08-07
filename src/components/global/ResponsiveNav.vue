<template>
  <div class="responsive-nav">
    <v-app-bar color="#2F4861"  fixed elevation="0">
      <v-container fluid>
        <v-row>
          <v-col
            cols="12"
            style="
              display: flex;
              justify-content: space-between;
              align-items: center;
              padding: 5px;
            "
          >
            <router-link :to="{ name: 'home' }">
              <img
                src="../../assets/logonav1.png"
                style="width: 70px; height: 40px"
              />
            </router-link>
            <div>
              <v-app-bar-nav-icon @click="openmenu"></v-app-bar-nav-icon>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </v-app-bar>
  </div>
</template>
<script setup>
import { inject } from "vue";
const emitter = inject("emitter");
const openmenu = () => {
  emitter.emit("openmenu");
};
</script>
