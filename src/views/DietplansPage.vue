<template>
  <div class="main-diet">
    <div class="diet">
      <img src="../assets/dietbackground.png" />
      <div class="content">
        <h1>Personalized <span>Diet</span> Plans</h1>
        <p>
          Kickstart your health journey with personalized diet plans tailored to
          your goals. Whether it's weight loss, muscle gain, or a balanced
          lifestyle, enjoy nutritious meal plans that keep you motivated. Start
          your path to healthier eating with us!
        </p>
        <router-link class="router" :to="{ name: 'PlanAi' }">
          <v-btn>Generate Your Plan</v-btn>
        </router-link>
      </div>
    </div>
    <div class="plans">
      <h1>Diet Guides</h1>
      <p>
        Confused about what diet you should follow? Our guides explain the
        different approaches to nutrition in detail. Read these guides and
        choose a diet style that best suits your goals, food preferences and
        lifestyle.
      </p>
      <v-container>
        <v-row>
          <v-col
            cols="12"
            sm="6"
            md="4"
            lg="4"
            v-for="item in mydietData"
            :key="item.id"
          >
            <v-card>
              <v-card-item>
                <router-link
                  class="planrouter"
                  :to="{ name: 'DietCategory', params: { id: item.id } }"
                >
                  <img :src="item.imageUrl" />
                  <v-card-title>{{ item.name }}</v-card-title>
                  <v-card-text>Category: {{ item.category }}</v-card-text>
                  <v-card-text>Difficulty: {{ item.difficulty }}</v-card-text>
                  <v-card-text
                    >DailyCalories: {{ item.dailyCalories }}</v-card-text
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
import { dietPlans } from "../store/dietPlans";

const mydietPlans = dietPlans();
const mydietData = computed(() => mydietPlans.dietData);
onMounted(async () => {
  await mydietPlans.getDiet();
});
</script>

<style scoped lang="scss">
.main-diet {
  .diet {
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
  .main-diet {
    .diet {
      height: 500px;
      .content {
        padding: 10px;
        width: 60%;
        h1 {
          font-size: 28px;
        }
        .v-btn {
          font-size: 13px;
          width: 50%;
        }
      }
    }
  }
}

@media (max-width: 767px) {
  .main-diet {
    .diet {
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
        .v-btn {
          font-size: 11px;
          width: 50%;
          text-transform: none;
        }
      }
    }
  }
}
</style>
