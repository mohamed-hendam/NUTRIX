<template>
  <div class="workout-category">
    <div class="header">
      <h1>{{ workout.name }}</h1>
      <p>{{ workout.description }}</p>
      <v-container>
        <v-table class="table">
          <tbody>
            <tr>
              <td>Category</td>
              <td class="end">{{ workout.category }}</td>
            </tr>
            <tr>
              <td>Difficulty</td>
              <td class="end">{{ workout.difficulty }}</td>
            </tr>
            <tr>
              <td>Goals</td>
              <td class="end">{{ workout.goals }}</td>
            </tr>
            <tr>
              <td>Key Features</td>
              <td class="end">{{ workout.keyFeatures }}</td>
            </tr>
            <tr>
              <td>Benefits</td>
              <td class="end">{{ workout.benefits }}</td>
            </tr>
            <tr>
              <td>Target Muscles</td>
              <td class="end">{{ workout.targetMuscles }}</td>
            </tr>
            <tr>
              <td>Equipments</td>
              <td class="end">{{ workout.equipment }}</td>
            </tr>
            <tr>
              <td>Duration</td>
              <td class="end">{{ workout.duration }} Min</td>
            </tr>
            <tr>
              <td>Exercise Count</td>
              <td class="end">{{ workout.exerciseCount }} Times</td>
            </tr>
            <tr>
              <td>Calories Burned</td>
              <td class="end">{{ workout.caloriesBurned }} Cal</td>
            </tr>
          </tbody>
        </v-table>
      </v-container>
    </div>
    <v-container>
      <div class="data">
        <div class="data-day" v-for="item in workout.days" :key="item.id">
          <h1>{{ item.name }}</h1>
          <h2>Day {{ item.day }}</h2>
          <v-row>
            <v-col
              cols="12"
              sm="6"
              md="4"
              lg="4"
              v-for="exer in item.exercises"
              :key="exer.id"
              class="exercise"
            >
              <v-card>
                <v-card-item>
                  <router-link
                    class="planrouter"
                    :to="{
                      name: 'WorkoutplanDetails',
                      params: { id: item.id },
                    }"
                  >
                    <img :src="exer.imageUrl" />
                    <v-card-title>{{ exer.name }}</v-card-title>
                    <v-card-text class="details"
                      ><span class="main-span">
                        <i class="fa-solid fa-bolt"> </i
                        ><span>{{ exer.sets }} </span> Set
                      </span>

                      <span class="main-span">
                        <i class="fa-solid fa-clock"></i>
                        <span>{{ exer.duration }} </span> Min
                      </span>
                    </v-card-text>
                  </router-link>
                </v-card-item>
              </v-card>
            </v-col>
          </v-row>
        </div>
      </div>
    </v-container>
  </div>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import { workoutPlans } from "../store/workoutPlans";

const route = useRoute();
const myworkoutPlans = workoutPlans();
const workout = computed(() => myworkoutPlans.detailPlan);

onMounted(async () => {
  await myworkoutPlans.getplanDetail(route.params.id);
});
</script>

<style lang="scss" scoped>
.workout-category {
  .header {
    h1 {
      text-align: center;
      color: #2f4861;
      padding: 20px;
    }

    p {
      color: grey;
      text-align: center;
    }
    .table {
      margin: 10px 10%;
      border: #2f4861 solid 1px;
      color: #2f4861;
      border-radius: 10px;
      .end {
        text-align: end;
      }
    }
  }

  .data {
    .data-day {
      h1 {
        color: #2f4861;
      }
      h2 {
        color: #1f4861a9;
      }
      .exercise {
        padding: 2%;
        .planrouter {
          text-decoration: none;
          img {
            width: 100%;
          }
          .v-card-title {
            color: rgba(0, 0, 0, 0.658);
            font-weight: 400;
            text-align: center;
          }
          .details {
            color: #2f4861;
            text-align: center;

            .main-span {
              padding: 10px;
              span {
                padding-left: 8px;
              }
            }
          }
        }
      }
    }
  }
}
</style>
