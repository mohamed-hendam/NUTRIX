<template>
  <div class="page-footer">
    <v-footer :app="true" absolute class="footer">
      <v-container fluid class="container">
        <v-row>
          <v-col cols="12" md="6" lg="5" class="col1">
            <router-link to="/">
              <img src="../../assets/logonav1.png" />
            </router-link>
            <p>
              Our website is your go-to platform for personalized diet and
              workout plans. Designed to match your goals and lifestyle, we help
              you build healthier habits, reach your fitness targets, and stay
              on track every step of the way.
            </p>
          </v-col>
          <v-col cols="6" md="3" lg="2" class="col2">
            <h3>Resources</h3>
            <div class="resources">
              <a
                href="https://www.amazon.com/Exercise-Equipment-Gym-Equipment/b?ie=UTF8&node=3407731"
                target="_blank"
              >
                Fitness tools</a
              >
              <a
                href="https://youtube.com/@oliversjostrom?si=5QacnoB_p5GTn4Fe"
                target="_blank"
                >Workout Videos</a
              >
              <a
                href="https://www.youtube.com/c/healthnutnutrition"
                target="_blank"
                >nutrition Guides</a
              >
              <a href="https://www.nutrition.gov/expert-q-a" target="_blank"
                >FAQ</a
              >
              <a
                href="https://inspirefitnessonline.com/success-stories/"
                target="_blank"
                >Success Stories</a
              >
              <a href="https://centr.com/" target="_blank">Membership</a>
            </div>
          </v-col>
          <v-col cols="6" md="3" lg="2" class="col3">
            <h3>Programs</h3>
            <div class="program">
              <router-link :to="{ name: 'Workoutplans' }" class="router"
                >Ultimate Workout Plans
              </router-link>

              <router-link :to="{ name: 'Dietplans' }" class="router">
                Personalized Diet Plans
              </router-link>

              <router-link :to="{ name: 'MyPlan' }" class="router">
                Your Plan By AI
              </router-link>

              <router-link :to="{ name: 'Exercise' }" class="router">
                Ultimate Exercise Guide
              </router-link>

              <router-link :to="{ name: 'Articles' }" class="router">
                Articles
              </router-link>

              <router-link :to="{ name: 'ChatbotPage' }" class="router">
                Chatbot Assistant
              </router-link>
            </div>
          </v-col>
          <v-col cols="3" md="3" lg="3" class="col4">
            <img src="../../assets/footer1.png" />
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="12">
            <div class="rigths">
              <v-divider></v-divider>
              <v-divider></v-divider>
              <p>
                &copy; {{ new Date().getFullYear() }} Developed By
                <span>Mohamed Hendam</span>
              </p>
              <p>all rights reserved</p>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </v-footer>
  </div>
</template>
<style lang="scss" scoped>
.page-footer {
  .footer {
    background-color: #2f4861;
    padding: 20px 0 0 10px;
    .container {
      color: white;
      .col1 {
        img {
          max-width: 20%;
        }

        p {
          font-size: 16px;
        }
      }
      .col2 {
        text-align: center;
        h3 {
          padding-bottom: 20px;
        }
        .resources {
          display: flex;
          justify-content: space-evenly;
          align-items: center;
          flex-direction: column;
          gap: 5px;

          a {
            color: white;
            text-decoration: none;
          }
        }
      }
      .col3 {
        text-align: center;
        h3 {
          padding-bottom: 20px;
        }
        .program {
          display: flex;
          justify-content: space-evenly;
          align-items: center;
          flex-direction: column;
          gap: 5px;
          .router {
            text-decoration: none;
            color: white;
          }
        }
      }
      .col4 {
        text-align: center;
        position: relative;
        img {
          position: absolute;
          left: 0%;
          top: -133px;
          width: 100%;
          height: 400px;
        }
      }
    }
  }
}
@media (max-width: 1250px) {
  .page-footer {
    .footer {
      .container {
        .col4 {
          display: none;
        }
      }
    }
  }
}
</style>
