<template>
  <div class="main">
    <div class="upper-img">
      <img src="../assets/recipe1.png" />
      <div class="content">
        <v-container>
          <div class="vedio">
            <iframe
              class="iframe"
              :src="embedVideo"
              width="100%"
              height="550"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            ></iframe>
          </div>
          <div class="bar">
            <div class="item">
              <p>
                Sets:
                <v-chip> {{ workout.sets }} Set</v-chip>
              </p>
            </div>
            <v-divider
              vertical
              :thickness="2"
              class="border-opacity-50"
            ></v-divider>
            <div class="item">
              <p>
                Reps:
                <v-chip> {{ workout.reps }} Rep</v-chip>
              </p>
            </div>
            <v-divider
              vertical
              :thickness="2"
              class="border-opacity-50"
            ></v-divider>
            <div class="item">
              <p>
                Duration:
                <v-chip> {{ workout.duration }} Min</v-chip>
              </p>
            </div>
            <v-divider
              vertical
              :thickness="2"
              class="border-opacity-50"
            ></v-divider>
            <div class="item">
              <p>
                Rest Time:
                <v-chip> {{ workout.restTime }} Min</v-chip>
              </p>
            </div>
          </div>
        </v-container>
      </div>
    </div>
    <v-container>
      <div class="header">
        <h1>{{ workout.name }}</h1>
      </div>
      <div class="details">
        <div class="data">
          <h1>How To Do</h1>
          <v-divider></v-divider>
          <p v-for="(item, index) in workout.instructions" :key="index">
            <v-chip>{{ index + 1 }} </v-chip> {{ item }}
          </p>
        </div>
        <div class="data">
          <h1>Tips</h1>
          <v-divider></v-divider>

          <p v-for="(item, index) in workout.tips" :key="index">
            <v-chip>{{ index + 1 }} </v-chip> {{ item }}
          </p>
        </div>
        <div class="data">
          <h1>Benefits</h1>
          <v-divider></v-divider>

          <p v-for="(item, index) in workout.benefits" :key="index">
            <v-chip>{{ index + 1 }} </v-chip> {{ item }}
          </p>
        </div>
      </div>
    </v-container>
  </div>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import { workoutPlans } from "../store/workoutPlans";

function convertToEmbed(url) {
  const match = url?.match(/[?&]v=([^&]+)/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : "";
}

const route = useRoute();
const myworkoutPlans = workoutPlans();
const workout = computed(() => myworkoutPlans.exerciseplan);

onMounted(async () => {
  await myworkoutPlans.getExercise(route.params.id);
});

const embedVideo = computed(() => convertToEmbed(workout.value?.videoUrl));
</script>

<style lang="scss" scoped>
.main {
  .upper-img {
    // height: 95vh;
    position: relative;
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .content {
      position: absolute;
      top: 5%;
      left: 10%;
      // transform: translateX(-10%);
      width: 80%;
      .vedio {
        .iframe {
          border-radius: 20px;
          width: 100%;
        }
      }
      .bar {
        background-color: white;
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-radius: 20px;
        padding: 30px;
        width: 80%;
        position: relative;
        left: 50%;
        transform: translateX(-50%);
        top: -20px;

        .item {
          p {
            color: #3f4861;
            font-weight: 600;
            //   padding: 10px;
            font-size: 18px;

            .v-chip {
              font-weight: 600;
              color: #2f4861;
              font-size: 18px;
              margin-left: 10px;
            }
          }
        }
      }
    }
  }
  .header {
    h1 {
      text-align: center;
      color: #2f4861;
      padding: 20px;
      font-size: 40px;
    }
    .head-data {
      display: flex;
      justify-content: start;
      align-items: center;
      gap: 2%;
      text-align: start;

      //   .head-data-details {
      //     p {
      //       color: #3f4861;
      //       font-weight: 700;
      //       padding: 10px;
      //       font-size: 20px;
      //     }
      //     .v-chip {
      //       font-weight: 700;
      //       color: #2f4861;
      //       font-size: 20px;
      //       padding: 20px;
      //     }
      //   }
    }
  }

  .details {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;

    .data {
      padding: 10px;
      margin: 10px;
      width: fit-content;
      border: 1px solid gray;
      border-radius: 20px;

      h1 {
        color: #2f4861;
        padding: 20px;
        text-align: center;
      }
      p {
        padding: 10px;
        color: #3f4861;
      }
    }

    // .data {
    //   padding: 10px;
    //   margin: 10px;
    //   width: fit-content;
    //   border: 1px solid gray;
    //   border-radius: 20px;

    //   h1 {
    //     color: #2f4861;
    //     padding: 20px;
    //   }
    //   p {
    //     padding: 10px;
    //     color: #3f4861;
    //   }
    // }
  }
}
</style>
