<template>
  <div class="nav-bar">
    <v-app-bar
      color="#2F4861"
      height="fit-content"
      class="pt-3"
      absolute
      elevation="0"
    >
      <v-container fluid>
        <v-row style="display: flex; align-items: center" class="row-one">
          <v-col cols="3">
            <router-link :to="{ name: 'home' }">
              <img
                src="../../assets/logonav1.png"
                style="width: 100px; height: 60px; margin-left: 20px"
              />
            </router-link>
          </v-col>
          <v-col cols="">
            <router-link
              :to="{ name: 'Workoutplans' }"
              class="router-page"
              active-class="active-link"
              >Workout Plans</router-link
            >
          </v-col>
          <v-col cols="">
            <router-link
              :to="{ name: 'Dietplans' }"
              class="router-page"
              active-class="active-link"
              >Diet plans</router-link
            >
          </v-col>
          <v-col cols="">
            <router-link
              :to="{ name: 'MyPlan' }"
              class="router-page"
              active-class="active-link"
              >My Plan</router-link
            >
          </v-col>
          <v-col cols="">
            <router-link
              :to="{ name: 'Exercise' }"
              class="router-page"
              active-class="active-link"
              >Exercises</router-link
            >
          </v-col>
          <v-col cols="">
            <router-link
              :to="{ name: 'Articles' }"
              class="router-page"
              active-class="active-link"
              >Articles</router-link
            >
          </v-col>
          <v-col cols="1"></v-col>
          <v-col cols="2" style="display: flex; gap: 10px">
            <router-link :to="{ name: 'Login' }" title="Log In">
              <div class="icon">
                <i class="fa-regular fa-user"></i>
              </div>
            </router-link>
            <router-link :to="{ name: 'ChatbotPage' }" title="Chat Bot">
              <div class="icon">
                <i class="fa-solid fa-user-astronaut"></i>
              </div>
            </router-link>
            <router-link :to="{ name: 'DrinkWater' }" title="Water Drink">
              <div class="icon">
                <i class="fa-solid fa-wine-bottle"></i>
              </div>
            </router-link>
          </v-col>
        </v-row>
      </v-container>
    </v-app-bar>
  </div>
</template>

<style scoped lang="scss">
.nav-bar {
  .v-col {
    padding: 4px;
    .search {
      display: flex;
      position: relative;
      :focus {
        outline: 1px solid #2f4861;
      }
      i {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        color: #2f4861;
        right: 5%;
      }
    }
  }
  .icon {
    border-radius: 5px;
    padding: 10px;
    width: fit-content;
    background-color: white;
    color: #2f4861;
    i {
      font-size: 25px;
    }
  }
  .row-one {
    height: 123px;
    .router-page {
      color: whitesmoke;
      text-decoration: none;
      font-size: 17px;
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
}
</style>
