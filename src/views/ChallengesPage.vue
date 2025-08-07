<template>
  <div class="challenge">
    <div class="upper-img">
      <img src="../assets/upperwork.png" class="main-background" />
      <div class="content" v-if="levelData.title">
        <v-container>
          <div class="bar">
            <div class="item">
              <h2>{{ levelData.description }}</h2>
              <h3>{{ levelData.title }}</h3>
            </div>
            <v-divider />
            <div class="period">
              <div class="item">
                <h3>Start:</h3>
                <input
                  type="date"
                  v-model="selectedDate"
                  id="date"
                  style="color: #2f4861"
                />
              </div>
              <div class="item">
                <h3>End:</h3>
                <input
                  type="date"
                  v-model="selectedDate"
                  id="date"
                  style="color: #2f4861"
                npm />
              </div>
            </div>
          </div>
        </v-container>
      </div>
    </div>

    <v-container>
      <div class="main-content">
        <div class="goal">
          <img src="../assets/challenge-goal.png" />
          <div class="text">
            <h1>Goal:</h1>
            <h2>
              Eat more unprocessed foods, reduce added sugars, and feel better.
            </h2>
          </div>
        </div>

        <div class="plan" v-if="levelData.days?.length">
          <v-expansion-panels v-model="panel">
            <v-expansion-panel
              v-for="item in levelData.days"
              :key="item.dayNumber"
            >
              <v-expansion-panel-title class="title">
                <v-checkbox
                  :model-value="completedDays.includes(item.dayNumber)"
                  @change="() => handleDayComplete(item.dayNumber)"
                />
                <span>Day {{ item.dayNumber }} : {{ item.title }}</span>
              </v-expansion-panel-title>

              <v-expansion-panel-text>
                <p>{{ item.description }}</p>
                <p><strong>Tip:</strong> {{ item.tip }}</p>
              </v-expansion-panel-text>
            </v-expansion-panel>
          </v-expansion-panels>
        </div>

        <div class="button">
          <v-btn
            :to="{ name: 'ChallengeLevel' }"
            :disabled="completedDays.length === 0"
            @click="handleFinish"
            color="#2f4861"
            class="finish-btn"
          >
            Finish Level
          </v-btn>
        </div>
      </div>
    </v-container>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { challengePlans } from "../store/challenge";

const route = useRoute();
const router = useRouter();
const store = challengePlans();

const panel = ref(0);
const completedDays = ref([]);
const selectedDate = ref("");

onMounted(async () => {
  await store.getLevel(route.params.id);
});

watch(
  () => route.params.id,
  async (newId) => {
    await store.getLevel(newId);
    completedDays.value = [];
  }
);

const levelData = computed(() => store.levelData || { days: [] });

async function handleDayComplete(dayNumber) {
  if (completedDays.value.includes(dayNumber)) return;
  const ok = await store.completeDay(dayNumber);
  if (ok) completedDays.value.push(dayNumber);
}

function handleFinish() {
  store.markLevelAsCompleted(Number(route.params.id));
}
</script>

<style scoped lang="scss">
.challenge {
  .upper-img {
    position: relative;
    .main-background {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .content {
      position: absolute;
      bottom: 0;
      left: 10%;
      width: 80%;
      .bar {
        background: white;
        border-radius: 20px;
        padding: 30px;
        width: 80%;
        margin: 0 auto;
        margin-top: 0;
        z-index: 22;
        .item {
          text-align: center;
          color: #2f4861;
        }
        .period {
          display: flex;
          justify-content: space-between;
          .item p {
            color: #888;
          }
        }
      }
    }
  }

  .main-content {
    .goal {
      display: flex;
      gap: 20px;
      padding: 10px;
      background: #69696933;
      border-radius: 20px;
      color: #2f4861;
      margin-bottom: 20px;
    }

    .plan {
      margin-bottom: 20px;
      .v-expansion-panel {
        margin: 10px;
        border-radius: 20px;
        background: #f9f9f9;
        .title span {
          color: #2f4861;
          font-weight: bold;
        }
      }
    }

    .button {
      text-align: center;
      .finish-btn {
        width: 30%;
        background: #2f4861 !important;
        color: white;
        height: 60px;
        border-radius: 30px;
        font-size: 18px;
        font-weight: bold;
      }
    }
  }
}
</style>
