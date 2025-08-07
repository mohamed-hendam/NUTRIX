<template>
  <div class="main-work-out">
    <div class="work-out">
      <img src="../assets/warkoutbackground.png" />
      <div class="content">
        <h1>Ultimate <span>Workout</span> Plans</h1>
        <p>
          Achieve your fitness goals and improve your health with our workout
          plans for all levels, from beginners to athletes. Boost strength,
          flexibility, and endurance. Start your fitness journey with us!
        </p>
        <router-link class="router" :to="{ name: 'PlanAi' }">
          <v-btn>Generate Your Plan</v-btn>
        </router-link>
      </div>
    </div>
    <div class="plans">
      <h1>Workout Categories</h1>
      <p>
        Choose a category that best suits the workout you're searching for. Once
        in the category, use the sort and filter options to find the right
        workout for your experience and goals.
      </p>
      <v-container>
        <v-row>
          <v-col
            cols="12"
            sm="6"
            md="4"
            lg="4"
            v-for="item in myworkoutData"
            :key="item.id"
          >
            <v-card>
              <v-card-item>
                <router-link
                  class="planrouter"
                  :to="{ name: 'WorkoutCategory', params: { id: item.id } }"
                >
                  <img :src="item.imageUrl" />
                  <v-card-title>{{ item.name }}</v-card-title>
                  <v-card-text>Category : {{ item.category }}</v-card-text>
                  <v-card-text>Difficulty : {{ item.difficulty }}</v-card-text>
                  <v-card-text>Duration : {{ item.duration }}</v-card-text>
                  <v-card-text
                    >Exercise Count : {{ item.exerciseCount }}</v-card-text
                  >
                  <v-card-text
                    >Calories Burned : {{ item.caloriesBurned }}</v-card-text
                  >
                </router-link>
              </v-card-item>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { workoutPlans } from "../store/workoutPlans";

const myworkoutPlans = workoutPlans();
const myworkoutData = computed(() => myworkoutPlans.workoutData);
onMounted(async () => {
  await myworkoutPlans.getWorkout();
});
</script>

<style scoped lang="scss">
.main-work-out {
  .work-out {
    height: 45%;
    position: relative;
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .content {
      color: white;
      padding: 10px;
      position: absolute;
      top: 30%;
      left: 10%;
      width: 33%;
      h1 {
        font-size: 30px;
        font-weight: bold;
        span {
          color: #cc4e17;
        }
      }
      p {
        font-size: 14px;
      }
      .router {
        text-decoration: none;
        .v-btn {
          border-radius: 30px;
          width: 60%;
          background-color: #2f4861;
          color: white;
        }
      }
    }
  }
  .plans {
    h1 {
      text-align: center;
      padding: 20px;
      color: #2f4861;
      font-size: 50px;
    }
    p {
      text-align: center;
      color: grey;
      margin: 10px auto;
      width: 80%;
    }
    .planrouter {
      text-decoration: none;
      img {
        width: 100%;
        height: 220px;
      }
      .v-card-title {
        color: #2f4861;
        font-weight: 600;
        text-align: center;
      }
      .v-card-text {
        text-align: center;
        color: rgb(67 67 67);
        padding: 8px;
      }
    }
  }
}

// medai quaries
@media (max-width: 990px) {
  .main-work-out {
    .work-out {
      height: 500px;
      .content {
        padding: 10px;
        width: 60%;
        h1 {
          font-size: 28px;
        }
        .router {
          .v-btn {
            font-size: 13px;
            width: 50%;
          }
        }
      }
    }
    .plans {
      h1 {
        font-size: 30px;
      }
    }
  }
}

@media (max-width: 767px) {
  .main-work-out {
    .work-out {
      height: 400px;
      .content {
        padding: 5px;
        width: 80%;
        h1 {
          font-size: 18px;
        }
        p {
          font-size: 11px;
          padding-bottom: 5px;
        }
        .router {
          .v-btn {
            font-size: 11px;
            width: 50%;
            text-transform: none;
          }
        }
      }
    }
    .plans {
      h1 {
        font-size: 30px;
        padding: 10px 0 0;
      }
      p {
        margin: 0 auto;
      }
    }
  }
}
</style>
