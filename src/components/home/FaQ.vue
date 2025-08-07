<template>
  <div class="faq">
    <h3>FAQ</h3>
    <v-container grid-list-xs>
      <v-row>
        <v-col cols="12">
          <v-expansion-panels v-model="panel">
            <v-expansion-panel>
              <v-expansion-panel-title
                style="font-weight: bold; color: #2f4861"
              >
                What is NUTRIX and how can it help me reach my goals?
              </v-expansion-panel-title>
              <v-expansion-panel-text>
                NUTRIX is a fitness platform that creates customized workout
                and diet plans based on your goals. With our support and
                personalized tools, it helps you stay on track and achieve
                lasting results.
              </v-expansion-panel-text>
            </v-expansion-panel>
            <v-expansion-panel>
              <v-expansion-panel-title
                style="font-weight: bold; color: #2f4861"
              >
                Can I change my plan after signing up?
              </v-expansion-panel-title>
              <v-expansion-panel-text>
                Yes, you can update your preferences anytime.
              </v-expansion-panel-text>
            </v-expansion-panel>
            <v-expansion-panel>
              <v-expansion-panel-title
                style="font-weight: bold; color: #2f4861"
              >
                What is my website, and how can it help me reach my goals?
              </v-expansion-panel-title>
              <v-expansion-panel-text>
                It’s a platform that creates custom workout and diet plans
                tailored to your goals.
              </v-expansion-panel-text>
            </v-expansion-panel>
            <v-expansion-panel>
              <v-expansion-panel-title
                style="font-weight: bold; color: #2f4861"
              >
                How will my diet plan be customized for me?
              </v-expansion-panel-title>
              <v-expansion-panel-text>
                Your diet plan is based on your goals, preferences, and
                nutritional needs.
              </v-expansion-panel-text>
            </v-expansion-panel>
            <v-expansion-panel>
              <v-expansion-panel-title
                style="font-weight: bold; color: #2f4861"
              >
                How do I get started with a workout plan on my website?
              </v-expansion-panel-title>
              <v-expansion-panel-text>
                Register, provide your details, and receive a plan designed for
                you.
              </v-expansion-panel-text>
            </v-expansion-panel>
          </v-expansion-panels>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>
<script setup>
import { ref } from "vue";

const panel = ref(0);
</script>
<style scoped lang="scss">
.faq {
  h3 {
    color: #2f4861;
    font-size: 40px;
    font-weight: 600;
    text-align: center;
    padding: 20px;
    letter-spacing: 5px;
  }
}
///////
@media (max-width: 990px) {
  .faq {
    h3 {
      color: #2f4861;
      font-size: 25px;
      font-weight: 700;
      padding: 15px;
    }
  }
}
///////
@media (max-width: 767px) {
  .faq {
    h3 {
      color: #2f4861;
      font-size: 25px;
      font-weight: 700;
      padding: 10px;
    }
  }
}
</style>
