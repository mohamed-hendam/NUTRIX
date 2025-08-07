<template>
  <div class="fixednav">
    <v-app-bar color="#2F4861" height="fit-content" fixed elevation="0">
      <v-container>
        <v-row>
          <v-col cols="2">
            <router-link :to="{ name: 'home' }">
              <i class="fa-solid fa-house home-icon"></i>
            </router-link>
          </v-col>
          <v-col cols="2">
            <router-link
              class="router-page"
              active-class="active-link"
              :to="{ name: 'Workoutplans' }"
              >Workout Plans</router-link
            >
          </v-col>
          <v-col cols="2">
            <router-link
              class="router-page"
              active-class="active-link"
              :to="{ name: 'Dietplans' }"
              >Diet plans</router-link
            >
          </v-col>
          <v-col cols="2">
            <router-link
              class="router-page"
              active-class="active-link"
              :to="{ name: 'MyPlan' }"
              >My Plan</router-link
            >
          </v-col>
          <v-col cols="2">
            <router-link
              class="router-page"
              active-class="active-link"
              :to="{ name: 'Exercise' }"
              >Exercises
            </router-link>
          </v-col>
          <v-col cols="2">
            <router-link
              class="router-page"
              active-class="active-link"
              :to="{ name: 'Articles' }"
              >Articles</router-link
            >
          </v-col>
        </v-row>
      </v-container>
    </v-app-bar>
  </div>
</template>
<style lang="scss" scoped>
.fixednav {
  .home-icon {
    font-size: 30px;
    color: white;
  }
  .router-page {
    color: whitesmoke;
    text-decoration: none;
    font-size: 14px;
    position: relative;
    &::after {
      content: "";
      position: absolute;
      bottom: -10px;
      left: 50%;
      width: 0;
      height: 1px;
      background-color: white;
      transition: width 0.4s ease-in-out;
      transform: translateX(-50%);
    }

    &:hover::after {
      width: 100%;
    }

    &.active-link {
      color: white;
      font-weight: bold;

      &::after {
        background-color: white;
        width: 100%;
      }
    }
  }
}
</style>
