<template>
  <div class="res-drawe">
    <v-navigation-drawer
      class="drawer-content pa-3"
      width="200"
      v-model="drawer"
      style="background-color: #2f4861"
    >
      <div
        class="header"
        style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: white;
          font-weight: 700;
        "
      >
        <router-link to="/">
          <img
            src="../../assets/logonav1.png"
            style="width: 70px; height: 50px"
          />
        </router-link>
        <i
          @click="drawer = false"
          class="fa-solid fa-xmark"
          style="font-size: 22px"
        ></i>
      </div>
      <v-divider style="color: white"></v-divider>
      <div class="content">
        <router-link
          :to="{ name: 'Workoutplans' }"
          style="
            color: white;
            text-decoration: none;
            display: flex;
            padding: 15px 10px;
            justify-content: start;
            align-items: center;
            gap: 10px;
          "
        >
          <i class="fa-solid fa-dumbbell"></i>
          <p style="font-weight: 700">Workout Plans</p>
        </router-link>
        <v-divider style="color: white"></v-divider>
      </div>
      <router-link
        :to="{ name: 'Dietplans' }"
        style="
          color: white;
          text-decoration: none;
          display: flex;
          padding: 15px 10px;
          justify-content: start;
          align-items: center;
          gap: 10px;
        "
      >
        <i class="fa-solid fa-pizza-slice"></i>
        <p style="font-weight: 700">Diet plans</p>
      </router-link>
      <v-divider style="color: white"></v-divider>
      <router-link
        :to="{ name: 'MyPlan' }"
        style="
          color: white;
          text-decoration: none;
          display: flex;
          padding: 10px;
          justify-content: start;
          align-items: center;
          gap: 10px;
        "
      >
        <i class="fa-solid fa-heart-pulse"></i>
        <p style="font-weight: 700">My Plan</p>
      </router-link>
      <v-divider style="color: white"></v-divider>
      <router-link
        :to="{ name: 'Exercise' }"
        style="
          color: white;
          text-decoration: none;
          display: flex;
          padding: 15px 10px;
          justify-content: start;
          align-items: center;
          gap: 10px;
        "
      >
        <i class="fa-solid fa-person-running"></i>
        <p style="font-weight: 700">Exercises</p>
      </router-link>
      <v-divider style="color: white"></v-divider>
      <router-link
        :to="{ name: 'Articles' }"
        style="
          color: white;
          text-decoration: none;
          display: flex;
          padding: 15px 10px;
          justify-content: start;
          align-items: center;
          gap: 10px;
        "
      >
        <i class="fa-solid fa-file-lines"></i>
        <p style="font-weight: 700">Articles</p>
      </router-link>
      <v-divider style="color: white"></v-divider>
      <router-link
        :to="{ name: 'Login' }"
        style="
          color: white;
          text-decoration: none;
          display: flex;
          padding: 15px 10px;
          justify-content: start;
          align-items: center;
          gap: 10px;
        "
      >
        <i class="fa-solid fa-arrow-right-to-bracket"></i>
        <p style="font-weight: 700">Log In</p>
      </router-link>
      <v-divider style="color: white"></v-divider>
    </v-navigation-drawer>
  </div>
</template>
<script setup>
import { inject, onMounted, ref } from "vue";
const emitter = inject("emitter");
const drawer = ref(false);
onMounted(() => {
  emitter.on("openmenu", () => {
    drawer.value = !drawer.value;
  });
});
</script>
