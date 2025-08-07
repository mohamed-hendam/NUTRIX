<template>
  <div class="diet-category">
    <div class="header">
      <h1>{{ diet.name }}</h1>
      <p>{{ diet.description }}</p>
      <v-container>
        <v-table class="table">
          <tbody>
            <tr>
              <td>Category</td>
              <td class="end">{{ diet.category }}</td>
            </tr>
            <tr>
              <td>Difficulty</td>
              <td class="end">{{ diet.difficulty }}</td>
            </tr>
            <tr>
              <td>Goals</td>
              <td class="end">{{ diet.goals }}</td>
            </tr>
            <tr>
              <td>Key Features</td>
              <td class="end">{{ diet.keyFeatures }}</td>
            </tr>
            <tr>
              <td>Benefits</td>
              <td class="end">{{ diet.benefits }}</td>
            </tr>
            <tr>
              <td>Daily Calories</td>
              <td class="end">{{ diet.dailyCalories }} Cal</td>
            </tr>
            <tr>
              <td>Duration</td>
              <td class="end">{{ diet.duration }} Min</td>
            </tr>
            <tr>
              <td>Protein Percentage</td>
              <td class="end">{{ diet.proteinPercentage }} %</td>
            </tr>
            <tr>
              <td>Carb Percentage</td>
              <td class="end">{{ diet.carbPercentage }} %</td>
            </tr>
            <tr>
              <td>Fat Percentage</td>
              <td class="end">{{ diet.fatPercentage }} %</td>
            </tr>
          </tbody>
        </v-table>
      </v-container>
    </div>
    <v-container>
      <div class="data">
        <div class="data-meal">
          <h1>Breakfast</h1>

          <v-row>
            <v-col
              cols="12"
              sm="6"
              md="6"
              lg="6"
              v-for="item in diet.breakfast"
              :key="item.id"
              class="meals"
            >
              <v-card>
                <v-card-item>
                  <router-link
                    class="planrouter"
                    :to="{ name: 'RecipesPage', params: { id: item.id } }"
                  >
                    <img :src="item.imageUrl" />
                    <v-card-title>{{ item.name }}</v-card-title>
                    <v-card-text class="details"
                      ><span class="main-span">
                        <i class="fa-solid fa-fire"> </i
                        ><span>{{ item.calories }} </span> kcal
                      </span>

                      <span class="main-span">
                        <i class="fa-solid fa-clock"></i>
                        <span>{{ item.time }} </span> min
                      </span>
                    </v-card-text>
                  </router-link>
                </v-card-item>
              </v-card>
            </v-col>
          </v-row>
        </div>

        <div class="data-meal">
          <h1>lunch</h1>

          <v-row>
            <v-col
              cols="12"
              sm="6"
              md="6"
              lg="6"
              v-for="item in diet.lunch"
              :key="item.id"
              class="meals"
            >
              <v-card>
                <v-card-item>
                  <router-link
                    class="planrouter"
                    :to="{ name: 'RecipesPage', params: { id: item.id } }"
                  >
                    <img :src="item.imageUrl" />
                    <v-card-title>{{ item.name }}</v-card-title>
                    <v-card-text class="details"
                      ><span class="main-span">
                        <i class="fa-solid fa-fire"> </i
                        ><span>{{ item.calories }} </span> kcal
                      </span>

                      <span class="main-span">
                        <i class="fa-solid fa-clock"></i>
                        <span>{{ item.time }} </span> min
                      </span>
                    </v-card-text>
                  </router-link>
                </v-card-item>
              </v-card>
            </v-col>
          </v-row>
        </div>

        <div class="data-meal">
          <h1>Dinner</h1>

          <v-row>
            <v-col
              cols="12"
              sm="6"
              md="6"
              lg="6"
              v-for="item in diet.dinner"
              :key="item.id"
              class="meals"
            >
              <v-card>
                <v-card-item>
                  <router-link
                    class="planrouter"
                    :to="{ name: 'RecipesPage', params: { id: item.id } }"
                  >
                    <img :src="item.imageUrl" />
                    <v-card-title>The Clean Eating Plan Guide</v-card-title>
                    <v-card-text class="details"
                      ><span class="main-span">
                        <i class="fa-solid fa-fire"> </i
                        ><span>{{ item.calories }} </span> kcal
                      </span>

                      <span class="main-span">
                        <i class="fa-solid fa-clock"></i>
                        <span>{{ item.time }} </span> min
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
import { dietPlans } from "../store/dietPlans";

const route = useRoute();
const mydietPlans = dietPlans();
const diet = computed(() => mydietPlans.detailPlan);

onMounted(async () => {
  await mydietPlans.getplanDetail(route.params.id);
});
</script>

<style lang="scss" scoped>
.diet-category {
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
    .data-meal {
      h1 {
        color: #2f4861;
      }
      .meals {
        padding: 2%;
        .planrouter {
          text-decoration: none;
          img {
            width: 100%;
            height: 220px;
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
