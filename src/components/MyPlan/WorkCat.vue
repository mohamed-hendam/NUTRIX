<template>
  <div class="work-out" v-if="workoutData && workoutData.plan">
    <h1 class="main-header">My Workout Plan</h1>
    <h4>Repeat This Plan Every Week</h4>
    <div class="second-header">
      <h2>
        Duration: <span>{{ workoutData.plan?.duration }}</span>
      </h2>
      <h2>
        Goal: <span>{{ workoutData.plan?.goal }}</span>
      </h2>
      <h2>
        RestDays:<span v-for="data in workoutData.plan?.rest_days" :key="data"
          >{{ data }}-</span
        >
      </h2>
    </div>
    <v-btn-toggle v-model="selectedDay" color="#1f4861" class="days-sheet">
      <v-btn v-for="data in workoutData.plan?.daily_plans" :key="data.day">
        <p>{{ data.day }}</p>
      </v-btn>
    </v-btn-toggle>
    <v-carousel
      class="carousel"
      :cycle="false"
      :interval="-1"
      :show-arrows="true"
      delimiter-icon="mdi-square"
      height="fit-content"
      v-model="selectedDay"
    >
      <v-carousel-item
        class="carousel-item"
        v-for="data in workoutData.plan?.daily_plans"
        :key="data.day"
      >
        <h1>{{ data.day }}</h1>
        <h3>Focus: {{ data.focus }}</h3>
        <div class="exercises">
          <div
            v-for="(exercise, index) in data.exercises"
            :key="index"
            class="exercise-item"
          >
            <h3 class="exercise-number">
              <span>Exercise</span> {{ index + 1 }}
            </h3>
            <v-divider></v-divider>

            <p><span>Name: </span> {{ exercise.name }}</p>
            <v-divider></v-divider>
            <p><span> MuscleGroup: </span> {{ exercise.muscle_group }}</p>
            <v-divider></v-divider>
            <p><span>Sets: </span> {{ exercise.sets }}</p>
            <v-divider></v-divider>
            <p><span>Reps: </span> {{ exercise.reps }}</p>
            <v-divider></v-divider>
            <p>
              <span>RestBetweenSets: </span> {{ workoutData.rest_between_sets }}
            </p>
            <v-divider></v-divider>
            <p><span>Intensity: </span> {{ exercise.intensity }}</p>
            <v-divider></v-divider>
            <h4>Notes:</h4>
            <div class="notes" v-for="note in exercise.notes" :key="note">
              <p>{{ note }}</p>
              <v-divider></v-divider>
            </div>
          </div>
        </div>
      </v-carousel-item>
    </v-carousel>
  </div>
  <div v-else class="no-data">
    <h1>
      Please Register To Generate Your Plan By Ai
      <i class="fa-solid fa-face-smile-beam"></i>
    </h1>
    <div class="button">
      <router-link class="router" :to="{ name: 'Signup' }">
        <v-btn>Register</v-btn>
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { myPlan } from "../../store/MyPlan";

const myPlanStore = myPlan();
const workoutData = computed(() => myPlanStore.myWorkoutData);
onMounted(async () => {
  await myPlanStore.getWorkout();
});

const selectedDay = ref(0);
</script>

<style lang="scss" scoped>
.work-out {
  background-color: #2f48611a;
  padding: 20px;

  .main-header {
    text-align: center;
    color: #1f4861;
    padding: 10px;
  }

  h4 {
    text-align: center;
    color: #3f4861;
  }
  .second-header {
    display: flex;
    align-items: center;
    flex-direction: column;
    flex-wrap: wrap;
    h2 {
      padding: 10px;
      color: #4b4b4b;
      span {
        color: #1f4861;
      }
    }
  }

  .days-sheet {
    display: block;
    margin: 10px auto;
    text-align: center;
    border: 1px solid #1f4861;
    width: fit-content;

    p {
      padding: 15px;
      display: block;
    }
  }

  .carousel {
    border-radius: 20px;
    box-shadow: -1px 1px 9px 0px #103a54;
    background-color: white;
    padding-bottom: 40px;
    .carousel-item {
      padding: 10px;
      h1 {
        text-transform: capitalize;
        text-align: center;
        color: #1f4861;
        border-bottom: 1px solid #1f4861;
        width: fit-content;
        margin: 10px auto;
      }
      h3 {
        text-align: center;
        color: #3f4861;
        width: fit-content;
        margin: 10px auto;
        border-bottom: 1px solid #3f4861;
      }
      .exercises {
        display: flex;
        justify-content: space-evenly;
        flex-wrap: wrap;
        gap: 5px;
        .exercise-item {
          min-width: 400px;
          border: 1px solid #1f4861;
          padding: 10px;
          margin: 10px;
          border-radius: 20px;
          display: flex;
          flex-direction: column;
          gap: 5px;

          p {
            padding: 5px 0;
            font-weight: 300;
            color: #4b4b4b;
            span {
              color: #1f4861;
              font-size: 17px;
              font-weight: 400;
            }
          }
          h4 {
            color: #2f4861;
            text-align: start;
            font-weight: 500;
          }

          .exercise-number {
            border-bottom: 0;
          }
        }
      }
    }
  }
  .final-notes {
    margin: 30px 5px;
    padding: 10px;
    border-radius: 20px;
    background: white;

    h3 {
      color: #2f4861;
      width: fit-content;
      padding: 10px;
    }
    .notesloop {
      p {
        color: #3f4861;
        padding: 10px;
      }
    }
  }
}

.no-data {
  h1 {
    text-align: center;
    color: #103a54;
  }
  .button {
    margin: 20px;
    text-align: center;
    .v-btn {
      width: 30%;
      background-color: #2f4861;
      color: white;
      height: 60px;
      border-radius: 30px;
      font-size: 20px;
      font-weight: bold;
      text-decoration: none;
    }
  }
}
///////
@media (max-width: 990px) {
  .work-out {
    .second-header {
      h2 {
        font-size: 20px;
      }
    }
    .days-sheet {
      background-color: white;
      width: 90%;
      display: flex;
      height: fit-content;
      flex-wrap: wrap;
      flex-direction: column;
    }
  }
}
///////
@media (max-width: 767px) {
  .work-out {
    .second-header {
      h2 {
        font-size: 14px;
      }
    }
    .days-sheet {
      width: 100%;
    }
    .carousel {
      .carousel-item {
        .exercises {
          .exercise-item {
            min-width: fit-content;
          }
        }
      }
    }
  }
}
</style>
