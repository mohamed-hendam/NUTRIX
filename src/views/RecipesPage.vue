<template>
  <div class="recipe">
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
              <i class="fa-solid fa-fire"></i>
              <span>{{ meal.calories }} cal </span>
            </div>
            <v-divider
              vertical
              :thickness="2"
              class="border-opacity-50"
            ></v-divider>
            <div class="item">
              <span> {{ meal.name }}</span>
            </div>

            <v-divider
              vertical
              :thickness="2"
              class="border-opacity-50"
            ></v-divider>
            <div class="item">
              <i class="fa-regular fa-clock"></i>
              <span>{{ meal.time }} min </span>
            </div>
          </div>
        </v-container>
      </div>
    </div>
    <div class="recipe-content">
      <v-container fluid>
        <v-row>
          <v-col cols="12" md="6" lg="6" class="col-one">
            <div class="ingredient">
              <h1>Ingredients</h1>

              <div class="item">
                <p v-for="(item, index) in meal.ingredients" :key="index">
                  <v-chip><i class="fa-solid fa-check"></i></v-chip>
                  {{ item }}
                </p>
              </div>
            </div>

            <div class="Benefits">
              <h1>Benefits</h1>

              <v-table>
                <tbody>
                  <tr v-for="(item, index) in meal.benefits" :key="index">
                    <td>{{ item }}</td>
                  </tr>
                </tbody>
              </v-table>
            </div>
          </v-col>
          <v-divider
            vertical
            :thickness="1"
            class="border-opacity-50"
          ></v-divider>
          <v-col cols="12" md="6" lg="6" class="col-tow">
            <h1>Instructions</h1>
            <p v-for="(item, index) in meal.steps" :key="index">
              <v-chip>{{ index + 1 }}</v-chip> {{ item }}
            </p>
          </v-col>
        </v-row>
      </v-container>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import { dietPlans } from "../store/dietPlans";

function convertToEmbed(url) {
  const match = url?.match(/[?&]v=([^&]+)/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : "";
}

const route = useRoute();
const mydietPlans = dietPlans();

onMounted(async () => {
  await mydietPlans.getmeal(route.params.id);
});

const meal = computed(() => mydietPlans.mealplan);

const embedVideo = computed(() => convertToEmbed(meal.value?.videoUrl));
</script>

<style scoped lang="scss">
.recipe {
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
        left: 10%;
        top: -20px;

        .item {
          i {
            font-size: 20px;
            color: #2f4861;
          }
          span {
            padding-left: 5px;
            font-size: 20px;
            color: #2f4861;
          }
        }
      }
    }
  }

  .recipe-content {
    .col-one {
      .ingredient {
        h1 {
          color: #1f4861;
          padding: 10px;
        }

        .item {
          color: #2f4861;

          padding: 20px;
          border: 1px solid #3f4861;
          width: 50%;
          margin: 10px auto;
          border-radius: 10px;
          h3 {
            color: #2f4861;
            padding: 10px;
            border-bottom: 1px solid #3f4861;
            text-align: center;
          }
          p {
            padding: 5px;
          }
        }
      }

      .Benefits {
        h1 {
          color: #1f4861;
          padding: 10px;
        }

        .v-table {
          background-color: #2f48612b;
        }
      }
    }
    .col-tow {
      h1 {
        color: #2f4861;
        padding: 10px;
      }

      p {
        padding: 10px;
        color: #3f4861;
      }
    }
    .suggest {
      h1 {
        color: #2f4861;
        padding: 10px;
      }
      .planrouter {
        text-decoration: none;
        img {
          width: 100%;
        }
        .v-card-title {
          color: #2f4861;
          font-weight: 400;
          text-align: center;
        }
      }
    }
  }
}

// medai quaries
@media (max-width: 990px) {
  .recipe {
    .upper-img {
      height: 85vh;

      .content {
        width: 100%;

        .bar {
          padding: 10px;
          width: 100%;
          left: 0%;

          .item {
            i {
              font-size: 15px;
            }
            span {
              font-size: 15px;
            }
          }
        }
      }
    }
  }
}
@media (max-width: 767px) {
}
</style>
