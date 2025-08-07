<template>
  <div class="myplan">
    <div class="choose">
      <v-btn-toggle v-model="value" class="toggle">
        <v-btn @click="choose = true" value="true">workout</v-btn>
        <v-btn @click="choose = false" value="false">diet</v-btn>
      </v-btn-toggle>
    </div>
    <UpperWork v-show="choose === true" />
    <UpperDiet v-show="choose === false" />
    <WorkCat v-show="choose === true" />
    <DietCat v-show="choose === false" />
  </div>
</template>

<script setup>
import UpperWork from "../components/MyPlan/UpperWork.vue";
import UpperDiet from "../components/MyPlan/UpperDiet.vue";
import WorkCat from "../components/MyPlan/WorkCat.vue";
import DietCat from "../components/MyPlan/DietCat.vue";
import { ref } from "vue";
const value = ref(true);
const choose = ref(true);
</script>

<style lang="scss" scoped>
.myplan {
  .choose {
    background-color: #2f4861;
    .toggle {
      width: 100%;
      .v-btn {
        width: 50%;
        background-color: transparent;
        font-size: 18px;
        color: white;
      }
    }
  }
}
</style>
