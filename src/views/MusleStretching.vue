<template>
  <div class="stretching">
    <h1>Stretches</h1>
    <p>
      Enhance flexibility and prevent injuries with effective full-body
      stretching routines.
    </p>
    <div>
      <v-container>
        <v-row>
          <v-col
            cols="12"
            sm="12"
            md="6"
            lg="4"
            class="vedios"
            v-for="data in mystretchesData"
            :key="data.id"
          >
            <div class="content">
              <iframe
                class="iframe"
                :src="data.videoUrl"
                width="340"
                height="250"
                frameborder="1"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
              ></iframe>
              <h3><span>Exersice Name:</span> {{ data.name }}</h3>
              <h3><span>Sets:</span> {{ data.sets }}</h3>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { exerciseData } from "../store/exercise";

const myexerciseData = exerciseData();
const mystretchesData = computed(() => myexerciseData.stretchesData);
onMounted(async () => {
  await myexerciseData.getStretches();
});
</script>

<style lang="scss" scoped>
.stretching {
  background-color: #2f48611a;
  h1 {
    color: #2f4861;
    text-align: center;
    padding: 40px 0 0;
  }
  p {
    color: #2f4861;
    text-align: center;
    padding: 10px;
  }
  .vedios {
    .content {
      padding: 20px;
      border-radius: 20px;
      width: fit-content;
      position: relative;
      box-shadow: -1px 1px 5px 0px #2f4861;
      background-color: white;

      iframe {
        border-radius: 20px;
      }
      h3 {
        text-align: center;
        color: #4f4861;
        span {
          color: #2f4861;
        }
      }
    }
  }
}
</style>
