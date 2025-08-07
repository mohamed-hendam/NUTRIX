<template>
  <div class="main-exersize">
    <div class="exercise">
      <img src="../assets/exercisebackground.png" />
      <div class="content">
        <h1>Your Ultimate <span>Exercise</span> Guide</h1>
        <p>
          Explore a wide range of exercises for every muscle group to build
          strength, improve endurance and achieve your goals with Nutrix.
        </p>
      </div>
    </div>
    <div class="plans">
      <h1>Excercises by Muscle Group</h1>
      <p>
        Choose the muscle group you want to target. Once in the muscle group,
        Find the best exercises for the equipment you have, your training
        experience, and goals.
      </p>

      <div class="muscle-group">
        <router-link class="router" :to="{ name: 'MusleArm' }">
          <v-card class="arm" variant="elevated">
            <img src="../assets/arm.svg" />
            <v-card-title> ARM </v-card-title>
          </v-card>
        </router-link>

        <router-link class="router" :to="{ name: 'MusleChest' }">
          <v-card class="chest" variant="elevated">
            <img src="../assets/chest.svg" />
            <v-card-title> Chest </v-card-title>
          </v-card>
        </router-link>

        <router-link class="router" :to="{ name: 'MusleAbs' }">
          <v-card class="abs" variant="elevated">
            <img src="../assets/abs.svg" />
            <v-card-title> ABS </v-card-title>
          </v-card>
        </router-link>

        <router-link class="router" :to="{ name: 'MusleLeg' }">
          <v-card class="chest" variant="elevated">
            <img src="../assets/leg.svg" />
            <v-card-title> LEG </v-card-title>
          </v-card>
        </router-link>

        <router-link class="router" :to="{ name: 'MusleBack' }">
          <v-card class="back-shoulder" variant="elevated">
            <img src="../assets/back.svg" />
            <v-card-title> Back & Shoulder </v-card-title>
          </v-card>
        </router-link>

        <router-link class="router" :to="{ name: 'MusleStretching' }">
          <v-card class="stretches" variant="elevated">
            <img src="../assets/stretching.svg" />
            <v-card-title> Stretches </v-card-title>
          </v-card>
        </router-link>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.exercise {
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
  }
}
.plans {
  h1 {
    text-align: center;
    padding: 10px;
    color: #2f4861;
  }
  p {
    text-align: center;
    padding: 10px;
    color: #3f4861;
  }
  .muscle-group {
    margin: 40px;
    display: flex;
    gap: 20px 80px;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    .router {
      text-decoration: none;
      :hover {
        transform: scale(1.05, 1.05);
        transition: 0.8s all ease-in-out;
      }
      .v-card {
        // margin: 20px 80px;
        padding: 5px;
        border-radius: 10px;
    box-shadow: -1px 1px 4px 0px #103a54;
    background-color: #2f4861;
    width: 100%;
    img {
      width: 100%;
    }
        .v-card-title {
          text-align: center;
          color: white;
          padding: 10px;
        }
      }
    }
  }
}
// medai quaries
@media (max-width: 990px) {
  .exercise {
    height: 500px;
    .content {
      padding: 10px;
      width: 60%;
      h1 {
        font-size: 28px;
      }
    }
  }
}

@media (max-width: 767px) {
  .exercise {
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
    }
  }
}
</style>
