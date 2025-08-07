<template>
  <v-container>
    <div
      class="challenge-level"
      v-if="challenge && challenge.levels && challenge.levels.length > 0"
    >
      <div class="header">
        <h1>{{ challenge.challengeTitle }}</h1>
        <h3>{{ challenge.description }}</h3>
      </div>

      <div class="levels">
        <div
          class="unlock-card"
          v-if="challenge.levels && challenge.levels.length > 0"
        >
          <router-link
            style="text-decoration: none"
            :to="{
              name: 'ChallengesPage',
              params: { id: challenge.levels[0].levelId },
            }"
          >
            <v-row>
              <v-col cols="3" md="1" class="number">
                <p>1</p>
              </v-col>
              <v-col cols="6" md="10" class="data">
                <h2>{{ challenge.levels[0].title }}</h2>
                <p>{{ challenge.levels[0].description }}</p>
              </v-col>
              <v-col cols="3" md="1" class="lock">
                <i class="fa-solid fa-unlock"></i>
              </v-col>
            </v-row>
          </router-link>
        </div>

        <div
          v-for="(level, index) in lockedLevels"
          :key="level.levelId"
          class="lock-card"
          :class="{ 'locked-style': !isLevelUnlocked(index + 1) }"
        >
          <router-link
            v-if="isLevelUnlocked(index + 1)"
            :to="{ name: 'ChallengesPage', params: { id: level.levelId } }"
            style="text-decoration: none"
          >
            <v-row>
              <v-col cols="3" md="1" class="number">
                <p>{{ index + 2 }}</p>
              </v-col>
              <v-col cols="6" md="10" class="data">
                <h2>{{ level.title }}</h2>
                <p>{{ level.description }}</p>
              </v-col>
              <v-col cols="3" md="1" class="lock">
                <i class="fa-solid fa-unlock"></i>
              </v-col>
            </v-row>
          </router-link>

          <div v-else>
            <v-row>
              <v-col cols="3" md="1" class="number">
                <p>{{ index + 2 }}</p>
              </v-col>
              <v-col cols="6" md="10" class="data">
                <h2>{{ level.title }}</h2>
                <p>{{ level.description }}</p>
              </v-col>
              <v-col cols="3" md="1" class="lock">
                <i class="fa-solid fa-lock"></i>
              </v-col>
            </v-row>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="no-data">
      <h1>
        Please Register To Show Your Challenges
        <i class="fa-solid fa-face-smile-beam"></i>
      </h1>
      <div class="button">
        <router-link class="router" :to="{ name: 'Signup' }">
          <v-btn>Register</v-btn>
        </router-link>
      </div>
    </div>
  </v-container>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { challengePlans } from "../store/challenge";

const challengePlansStore = challengePlans();
const challenge = computed(() => challengePlansStore.challengeData);

onMounted(async () => {
  await challengePlansStore.getChallenge();
});

const lockedLevels = computed(() => {
  return challenge.value.levels ? challenge.value.levels.slice(1) : [];
});

function isLevelUnlocked(index) {
  return challengePlansStore.completedLevels.includes(
    challenge.value.levels[index - 1]?.levelId
  );
}
</script>

<style lang="scss" scoped>
.challenge-level {
  .header {
    text-align: center;
    padding: 10px;
    h1 {
      color: #2f4861;
    }
    h3 {
      color: grey;
    }
  }
  .levels {
    .unlock-card,
    .lock-card {
      border: 1px solid #00000040;
      border-radius: 20px;
      margin: 10px;
      padding: 10px;
      background-color: #ffffff;

      .number {
        display: flex;
        justify-content: center;
        align-items: center;
        p {
          padding: 10px;
          background-color: #2f4861;
          color: white;
          border-radius: 50%;
          font-size: 18px;
        }
      }
      .data {
        color: #2f4861;
      }
      .lock {
        display: flex;
        justify-content: center;
        align-items: center;
        i {
          font-size: 25px;
          color: #2f4861;
        }
      }
    }

    .locked-style {
      background-color: #0000001a !important;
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
</style>
