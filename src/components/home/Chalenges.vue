<template>
  <div class="challenges">
    <h3>Challenges</h3>
    <v-container grid-list-xs>
      <v-row>
        <v-col cols="12" sm="2" md="4" lg="4">
          <router-link :to="{ name: 'ChallengeLevel' }" class="router">
            <img src="../../assets/chalenge1.png" width="100%" />
          </router-link>
        </v-col>
        <v-col cols="12" sm="2" md="4" lg="4">
          <router-link :to="{ name: 'ChallengeLevel' }" class="router">
            <img src="../../assets/chalenge2.png" width="100%" />
          </router-link>
        </v-col>
        <v-col cols="12" sm="2" md="4" lg="4">
          <router-link :to="{ name: 'ChallengeLevel' }" class="router">
            <img src="../../assets/chalenge3.png" width="100%" />
          </router-link>
        </v-col>
        <v-col cols="12" sm="2" md="4" lg="4">
          <router-link :to="{ name: 'ChallengeLevel' }" class="router">
            <img src="../../assets/chalenge4.png" width="100%" />
          </router-link>
        </v-col>
        <v-col cols="12" sm="2" md="4" lg="4">
          <router-link :to="{ name: 'ChallengeLevel' }" class="router">
            <img src="../../assets/chalenge5.png" width="100%" />
          </router-link>
        </v-col>
        <v-col cols="12" sm="2" md="4" lg="4">
          <router-link :to="{ name: 'ChallengeLevel' }" class="router">
            <img src="../../assets/chalenge6.png" width="100%" />
          </router-link>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>
<style scoped lang="scss">
.challenges {
  h3 {
    color: #2f4861;
    font-size: 40px;
    font-weight: 800;
    padding: 20px 20px 20px 10%;
  }
  .router {
    :hover {
      transform: scale(1.05, 1.05);
      transition: 0.4s all ease-in-out;
    }
  }
}
///////
@media (max-width: 990px) {
  .workout-rec {
    h3 {
      color: #2f4861;
      font-size: 25px;
      font-weight: 700;
      padding: 10px 10px 10px 10%;
    }
  }
}
///////
@media (max-width: 767px) {
  .workout-rec {
    h3 {
      color: #2f4861;
      font-size: 25px;
      font-weight: 700;
      padding: 0px 10px 10px 5%;
    }
  }
}
</style>
