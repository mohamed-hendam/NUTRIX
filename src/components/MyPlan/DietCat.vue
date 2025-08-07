<template>
  <div class="diet" v-if="dietData && dietData.plan">
    <h1 class="main-header">My Diet Plan</h1>
    <h4>Repeat This Plan Every Week</h4>

    <div class="second-header">
      <h2 class="one"><span>Duration:</span> {{ dietData.plan?.duration }}</h2>
      <h2 class="one"><span>Goal:</span> {{ dietData.plan?.goal }}</h2>
    </div>

    <v-btn-toggle v-model="selectedDay" color="#1f4861" class="days-sheet">
      <v-btn
        v-for="(item, index) in dietData.plan?.daily_plans"
        :key="item.day"
        :value="index"
      >
        <span>{{ item.day }}</span>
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
        v-for="day in dietData.plan?.daily_plans"
        :key="day.day"
      >
        <h1>{{ day.day }}</h1>

        <div class="meals">
          <div
            class="meal-item"
            v-for="meal in Object.keys(day.meals)"
            :key="meal"
          >
            <h2>{{ meal }}</h2>

            <div class="items">
              <div class="main-meal">
                <p class="item-name">
                  <span>{{ day.meals[meal].main.name }}</span>
                </p>
                <p><span>Portion: </span> {{ day.meals[meal].main.portion }}</p>
                <v-divider></v-divider>

                <p>
                  <span>Calories: </span> {{ day.meals[meal].main.calories }}
                </p>

                <h4 class="macronutrient">Macronutrients:</h4>
                <div class="macronutrients-distribution">
                  <p>
                    <span>Carbs: </span>
                    {{ day.meals[meal].main.macronutrients.carbs }}
                  </p>
                  <v-divider vertical></v-divider>
                  <p>
                    <span>Protein: </span>
                    {{ day.meals[meal].main.macronutrients.protein }}
                  </p>
                  <v-divider vertical></v-divider>
                  <p>
                    <span>Fat: </span>
                    {{ day.meals[meal].main.macronutrients.fat }}
                  </p>
                </div>
              </div>

              <div
                class="alternatives-divider"
                v-for="alt in day.meals[meal].alternatives"
                :key="alt.name"
              >
                <v-divider><p>OR</p></v-divider>
                <div class="alternatives">
                  <p class="item-name">
                    <span>{{ alt.name }}</span>
                  </p>
                  <p><span>Portion: </span> {{ alt.portion }}</p>
                  <v-divider></v-divider>
                  <p><span>Calories: </span> {{ alt.calories }}</p>

                  <h4 class="macronutrient">Macronutrients:</h4>
                  <div class="macronutrients-distribution">
                    <p><span>Carbs: </span> {{ alt.macronutrients.carbs }}</p>
                    <v-divider vertical></v-divider>
                    <p>
                      <span>Protein: </span> {{ alt.macronutrients.protein }}
                    </p>
                    <v-divider vertical></v-divider>
                    <p><span>Fat: </span> {{ alt.macronutrients.fat }}</p>
                  </div>
                </div>
              </div>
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
const dietData = computed(() => myPlanStore.myDietData);

const selectedDay = ref(0);

onMounted(async () => {
  await myPlanStore.getDiet();
});
</script>

<style lang="scss" scoped>
.diet {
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
    .one {
      text-align: center;
    }
    .two {
      text-align: center;
    }
    .three {
      text-align: center;
    }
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

    span {
      padding: 15px;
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
      h2 {
        text-align: center;
        color: #3f4861;
        width: fit-content;
        margin: 10px auto;
        border: 1px solid #3f4861;
        padding: 10px;
        border-radius: 20px;
      }
      .meals {
        display: flex;
        justify-content: space-evenly;
        flex-wrap: wrap;
        gap: 5px;
        .meal-item {
          .items {
            padding: 20px;
            border: 1px solid #1f4861;
            border-radius: 20px;
            margin: 10px;
            display: flex;
            flex-direction: column;
            gap: 10px;

            .main-meal {
              padding: 20px;
              border: 1px solid #e4d4d4;
              border-radius: 20px;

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
                border: 1px solid #e4d4d4;
                padding: 5px;
                border-radius: 10px;
                font-weight: 400;
              }

              .item-name {
                text-align: center;
                border: 1px solid #e4d4d4;
                padding: 5px;
                border-radius: 10px;
              }

              .macronutrients-distribution {
                display: flex;
                justify-content: space-between;
                gap: 15px;
                p {
                  font-weight: 300;
                  span {
                    font-weight: 300;
                  }
                }
              }
            }

            .v-divider__wrapper {
              p {
                color: #1f4861;
                padding: 10px;
              }
            }

            .alternatives {
              padding: 20px;
              border: 1px solid #e4d4d4;
              border-radius: 20px;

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
                border: 1px solid #e4d4d4;
                padding: 5px;
                border-radius: 10px;
                font-weight: 400;
              }

              .item-name {
                text-align: center;
                border: 1px solid #e4d4d4;
                padding: 5px;
                border-radius: 10px;
              }

              .macronutrients-distribution {
                display: flex;
                justify-content: space-between;
                gap: 15px;
                p {
                  font-weight: 300;
                  span {
                    font-weight: 300;
                  }
                }
              }
            }
          }
        }
      }
    }
  }

  .mainshop {
    margin: 20px 5px;
    padding: 10px;
    border-radius: 20px;
    background: white;
    h1 {
      color: #2f4861;
      padding: 10px;
    }
    .shoppingList {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 20px;
      flex-wrap: wrap;
      padding: 10px;
      .shop-items {
        padding: 10px;
        p {
          color: #3f4861;
          span {
            color: #2f4861;
            font-weight: 600;
          }
        }
      }
    }
  }

  .main-hydrationplan {
    margin: 20px 5px;
    padding: 10px;
    border-radius: 20px;
    background: white;
    h1 {
      color: #2f4861;
      padding: 10px;
    }
    .hydrationplan {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 20px;
      flex-wrap: wrap;
      padding: 10px;
      .hydrationloop {
        padding: 10px;
        p {
          color: #3f4861;
          span {
            color: #2f4861;
            font-weight: 600;
          }
        }
      }
    }
  }

  .main-progressTracking {
    margin: 20px 5px;
    padding: 10px;
    border-radius: 20px;
    background: white;
    h1 {
      color: #2f4861;
      padding: 10px;
    }
    .progressTracking {
      padding: 10px;
      p {
        color: #3f4861;
        span {
          color: #2f4861;
          font-weight: 600;
        }
      }
    }
  }

  .main-notes {
    margin: 20px 5px;
    padding: 10px;
    border-radius: 20px;
    background: white;
    h1 {
      color: #2f4861;
      padding: 10px;
    }
    .notes {
      padding: 10px;
      p {
        color: #3f4861;
        span {
          color: #2f4861;
          font-weight: 600;
        }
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
  .diet {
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
  .diet {
    .second-header {
      h2 {
        font-size: 14px;
      }
    }
    .days-sheet {
      width: 100%;
    }
  }
}
</style>
