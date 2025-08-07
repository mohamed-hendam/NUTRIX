<template>
  <div class="plan-ai">
    <h1>Let’s know more about you</h1>
    <v-container>
      <v-row>
        <v-col cols="12">
          <div class="quations">
            <div class="quation1">
              <h3>Your Gender</h3>
              <v-btn-toggle
                v-model="userPlanData.gender"
                color="#1f4861"
                mandatory
                class="Gender"
              >
                <v-btn value="male"> Male </v-btn>
                <v-btn value="female"> Female </v-btn>
              </v-btn-toggle>

              <h3>How old are you?</h3>
              <v-number-input
                v-model="userPlanData.age"
                :reverse="false"
                controlVariant="default"
                label="Enter a number in year"
                :hideInput="false"
                :inset="false"
                class="num"
                type="number"
                min="0"
              ></v-number-input>
              <h3>How tall are you?</h3>
              <v-number-input
                v-model="userPlanData.height"
                :reverse="false"
                controlVariant="default"
                label="Enter a number in meter"
                :hideInput="false"
                :inset="false"
                class="num"
                type="number"
                min="0"
                max="3"
                step="0.1"
              ></v-number-input>

              <h3>What is your current weight?</h3>
              <v-number-input
                v-model="userPlanData.weight"
                :reverse="false"
                controlVariant="default"
                label="Enter a number in kelogram"
                :hideInput="false"
                :inset="false"
                class="num"
                type="number"
                min="0"
              ></v-number-input>
            </div>
            <div class="quation2">
              <h3>What is your goal?</h3>

              <v-btn-toggle
                v-model="userPlanData.goal"
                color="#1f4861"
                mandatory
                class="user-goal"
              >
                <v-btn value="GainingMuscle">
                  <v-icon>mdi-weight-lifter</v-icon>
                  <span>Gaining Muscle</span>
                </v-btn>
                <v-btn value="BurningFat">
                  <i class="fa-solid fa-weight-scale"></i>
                  <span>Burning Fat</span>
                </v-btn>
                <v-btn value="ImprovingHealth">
                  <v-icon>mdi-heart-pulse</v-icon>
                  <span>Improve Health</span>
                </v-btn>
                <v-btn value="ReducingStress">
                  <v-icon>mdi-meditation</v-icon>
                  <span>Reduce Stress</span>
                </v-btn>
              </v-btn-toggle>
            </div>
            <div class="quation3">
              <h3>What is your activity level?</h3>

              <v-btn-toggle
                v-model="userPlanData.activityLevel"
                color="#1f4861"
                mandatory
                class="activity-level"
              >
                <v-btn value="Sedentary--I do almost no exercise">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="25"
                    viewBox="0 0 22 25"
                    fill="none"
                  >
                    <path
                      d="M0.5 13.5C0.5 13.2239 0.723858 13 1 13H4.66667C4.94281 13 5.16667 13.2239 5.16667 13.5V23.5C5.16667 23.7761 4.94281 24 4.66667 24H1C0.723858 24 0.5 23.7761 0.5 23.5V13.5ZM8.66666 7.5C8.66666 7.22386 8.89052 7 9.16666 7H12.8333C13.1095 7 13.3333 7.22386 13.3333 7.5V23.5C13.3333 23.7761 13.1095 24 12.8333 24H9.16667C8.89052 24 8.66666 23.7761 8.66666 23.5V7.5ZM16.8333 1.5C16.8333 1.22386 17.0572 1 17.3333 1H21C21.2761 1 21.5 1.22386 21.5 1.5V23.5C21.5 23.7761 21.2761 24 21 24H17.3333C17.0572 24 16.8333 23.7761 16.8333 23.5V1.5Z"
                      fill="white"
                      stroke="#2F4861"
                    />
                  </svg>
                  <div
                    class="d-flex justify-start align-start flex-column px-4"
                  >
                    <h4>Sedentary</h4>
                    <h6>I do almost no exercise</h6>
                  </div>
                </v-btn>
                <v-btn
                  value="Slightly Active--I exercise up to 2 hours in a week"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="25"
                    viewBox="0 0 22 25"
                    fill="none"
                  >
                    <path
                      d="M0 13.5C0 12.9477 0.447715 12.5 1 12.5H4.66667C5.21896 12.5 5.66667 12.9477 5.66667 13.5V23.5C5.66667 24.0523 5.21896 24.5 4.66667 24.5H1C0.447716 24.5 0 24.0523 0 23.5V13.5Z"
                      fill="#2F4861"
                    />
                    <path
                      d="M8.16666 7.5C8.16666 6.94772 8.61438 6.5 9.16666 6.5H12.8333C13.3856 6.5 13.8333 6.94772 13.8333 7.5V23.5C13.8333 24.0523 13.3856 24.5 12.8333 24.5H9.16666C8.61438 24.5 8.16666 24.0523 8.16666 23.5V7.5Z"
                      fill="white"
                    />
                    <path
                      d="M16.3333 1.5C16.3333 0.947716 16.781 0.5 17.3333 0.5H21C21.5523 0.5 22 0.947715 22 1.5V23.5C22 24.0523 21.5523 24.5 21 24.5H17.3333C16.781 24.5 16.3333 24.0523 16.3333 23.5V1.5Z"
                      fill="white"
                    />
                    <path
                      d="M0.5 13.5C0.5 13.2239 0.723857 13 1 13H4.66667C4.94281 13 5.16667 13.2239 5.16667 13.5V23.5C5.16667 23.7761 4.94281 24 4.66667 24H1C0.723858 24 0.5 23.7761 0.5 23.5V13.5ZM8.66666 7.5C8.66666 7.22386 8.89052 7 9.16666 7H12.8333C13.1095 7 13.3333 7.22386 13.3333 7.5V23.5C13.3333 23.7761 13.1095 24 12.8333 24H9.16666C8.89052 24 8.66666 23.7761 8.66666 23.5V7.5ZM16.8333 1.5C16.8333 1.22386 17.0572 1 17.3333 1H21C21.2761 1 21.5 1.22386 21.5 1.5V23.5C21.5 23.7761 21.2761 24 21 24H17.3333C17.0572 24 16.8333 23.7761 16.8333 23.5V1.5Z"
                      stroke="#2F4861"
                    />
                  </svg>
                  <div
                    class="d-flex justify-start align-start flex-column px-4"
                  >
                    <h4>Slightly Active</h4>
                    <h6>I exercise up to 2 hours in a week</h6>
                  </div>
                </v-btn>
                <v-btn
                  value="Moderately Active--I exercise up to 4 hours in a week"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="25"
                    viewBox="0 0 22 25"
                    fill="none"
                  >
                    <path
                      d="M0 13.5C0 12.9477 0.447715 12.5 1 12.5H4.66667C5.21896 12.5 5.66667 12.9477 5.66667 13.5V23.5C5.66667 24.0523 5.21896 24.5 4.66667 24.5H1C0.447715 24.5 0 24.0523 0 23.5V13.5Z"
                      fill="#2F4861"
                    />
                    <path
                      d="M8.16666 7.5C8.16666 6.94772 8.61438 6.5 9.16666 6.5H12.8333C13.3856 6.5 13.8333 6.94772 13.8333 7.5V23.5C13.8333 24.0523 13.3856 24.5 12.8333 24.5H9.16666C8.61438 24.5 8.16666 24.0523 8.16666 23.5V7.5Z"
                      fill="#2F4861"
                    />
                    <path
                      d="M16.3333 1.5C16.3333 0.947716 16.781 0.5 17.3333 0.5H21C21.5523 0.5 22 0.947715 22 1.5V23.5C22 24.0523 21.5523 24.5 21 24.5H17.3333C16.781 24.5 16.3333 24.0523 16.3333 23.5V1.5Z"
                      fill="white"
                    />
                    <path
                      d="M0.5 13.5C0.5 13.2239 0.723857 13 1 13H4.66667C4.94281 13 5.16667 13.2239 5.16667 13.5V23.5C5.16667 23.7761 4.94281 24 4.66667 24H1C0.723858 24 0.5 23.7761 0.5 23.5V13.5ZM8.66666 7.5C8.66666 7.22386 8.89052 7 9.16666 7H12.8333C13.1095 7 13.3333 7.22386 13.3333 7.5V23.5C13.3333 23.7761 13.1095 24 12.8333 24H9.16666C8.89052 24 8.66666 23.7761 8.66666 23.5V7.5ZM16.8333 1.5C16.8333 1.22386 17.0572 1 17.3333 1H21C21.2761 1 21.5 1.22386 21.5 1.5V23.5C21.5 23.7761 21.2761 24 21 24H17.3333C17.0572 24 16.8333 23.7761 16.8333 23.5V1.5Z"
                      stroke="#2F4861"
                    />
                  </svg>
                  <div
                    class="d-flex justify-start align-start flex-column px-4"
                  >
                    <h4>Moderately Active</h4>
                    <h6>I exercise up to 4 hours in a week</h6>
                  </div>
                </v-btn>
                <v-btn value="Very Active--I exercise for 4+ hours in a week">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="25"
                    viewBox="0 0 22 25"
                    fill="none"
                  >
                    <path
                      d="M0 13.5C0 12.9477 0.447715 12.5 1 12.5H4.66667C5.21896 12.5 5.66667 12.9477 5.66667 13.5V23.5C5.66667 24.0523 5.21896 24.5 4.66667 24.5H1C0.447716 24.5 0 24.0523 0 23.5V13.5Z"
                      fill="#2F4861"
                    />
                    <path
                      d="M8.16666 7.5C8.16666 6.94772 8.61438 6.5 9.16666 6.5H12.8333C13.3856 6.5 13.8333 6.94772 13.8333 7.5V23.5C13.8333 24.0523 13.3856 24.5 12.8333 24.5H9.16667C8.61438 24.5 8.16666 24.0523 8.16666 23.5V7.5Z"
                      fill="#2F4861"
                    />
                    <path
                      d="M16.3333 1.5C16.3333 0.947716 16.781 0.5 17.3333 0.5H21C21.5523 0.5 22 0.947715 22 1.5V23.5C22 24.0523 21.5523 24.5 21 24.5H17.3333C16.781 24.5 16.3333 24.0523 16.3333 23.5V1.5Z"
                      fill="#2F4861"
                    />
                  </svg>
                  <div
                    class="d-flex justify-start align-start flex-column px-4"
                  >
                    <h4>Very Active</h4>
                    <h6>I exercise for 4+ hours in a week</h6>
                  </div>
                </v-btn>
              </v-btn-toggle>
            </div>
            <div class="quation4">
              <h3>
                Do you have any dietary restrictions, allergies or foods you
                dislike?
              </h3>

              <v-btn-toggle
                v-model="userPlanData.dietaryRestrictions"
                color="#1f4861"
                mandatory
                multiple
                class="dietary-restrictions"
              >
                <v-btn value="None">
                  <span>None</span>
                </v-btn>
                <v-btn value="Vegetarian">
                  <span>Vegetarian</span>
                </v-btn>
                <v-btn value="Gluten-Free">
                  <span>Gluten-Free</span>
                </v-btn>
                <v-btn value="Dairy-Free">
                  <span>Dairy-Free</span>
                </v-btn>
                <v-btn value="Other health concerns">
                  <span>Other health concerns</span>
                </v-btn>
              </v-btn-toggle>
              <v-text-field
                v-model="userPlanData.otherDietaryRestrictions"
                label="If Other, please specify"
                class="other-dietary-restrictions"
              ></v-text-field>
            </div>
            <div class="quation5">
              <h3>What kind of diet do you prefer?</h3>

              <v-btn-toggle
                v-model="userPlanData.preferredDiet"
                color="#1f4861"
                mandatory
                class="diet-kind"
              >
                <v-btn value="Balanced">
                  <span>Balanced</span>
                </v-btn>
                <v-btn value="Mediterranean">
                  <span>Mediterranean</span>
                </v-btn>
                <v-btn value="Low carb">
                  <span>Low carb</span>
                </v-btn>
                <v-btn value="Dash">
                  <span>Dash</span>
                </v-btn>
                <v-btn value="Keto">
                  <span>Keto</span>
                </v-btn>
              </v-btn-toggle>
            </div>
            <div class="quation6">
              <h3>
                Do you have any medical conditions or physical concerns we
                should consider?
              </h3>

              <v-btn-toggle
                v-model="userPlanData.medicalConditions"
                color="#1f4861"
                mandatory
                multiple
                class="medical-state"
              >
                <v-btn value="None">
                  <span>None</span>
                </v-btn>
                <v-btn value="Diabetes">
                  <span>Diabetes</span>
                </v-btn>
                <v-btn value="Heart conditions">
                  <span>Heart conditions</span>
                </v-btn>
                <v-btn value="High cholesterol">
                  <span>High cholesterol</span>
                </v-btn>
                <v-btn value="Other health concerns">
                  <span>Other health concerns</span>
                </v-btn>
              </v-btn-toggle>
              <v-text-field
                v-model="userPlanData.othermedicalConditions"
                label="If Other, please specify"
                class="other-medical-state"
              ></v-text-field>
            </div>
            <div class="quation7">
              <h3>What is your Fitness level?</h3>

              <v-btn-toggle
                v-model="userPlanData.fitnessLevel"
                color="#1f4861"
                mandatory
                class="Fitness-level"
              >
                <v-btn value="Beginner">
                  <div class="d-flex justify-start align-start flex-column">
                    <h4>Beginner</h4>
                    <h6>I have been working out for 0-1 month</h6>
                  </div>
                </v-btn>
                <v-btn value="Intermediate">
                  <div class="d-flex justify-start align-start flex-column">
                    <h4>Intermediate</h4>
                    <h6>I have been working out for 1-24 months</h6>
                  </div>
                </v-btn>
                <v-btn value="Advanced">
                  <div class="d-flex justify-start align-start flex-column">
                    <h4>Advanced</h4>
                    <h6>I have been working out for 24+ months</h6>
                  </div>
                </v-btn>
              </v-btn-toggle>
            </div>
            <div class="quation8">
              <h3>How many days a week can you workout?</h3>

              <v-btn-toggle
                v-model="userPlanData.weeklyWorkoutDays"
                color="#1f4861"
                mandatory
                class="workout-days"
              >
                <v-btn value="1 Day">
                  <span>1 Day</span>
                </v-btn>
                <v-btn value="2 Days">
                  <span>2 Days</span>
                </v-btn>
                <v-btn value="3 Days">
                  <span>3 Days</span>
                </v-btn>
                <v-btn value="4 Days">
                  <span>4 Days</span>
                </v-btn>
                <v-btn value="5 Days">
                  <span>5 Days</span>
                </v-btn>
                <v-btn value="6 Days">
                  <span>6 Days</span>
                </v-btn>
              </v-btn-toggle>
            </div>
            <div class="quation9">
              <h3>How long can you spend working out?</h3>

              <v-btn-toggle
                v-model="userPlanData.workoutDuration"
                color="#1f4861"
                mandatory
                class="workout-period"
              >
                <v-btn value="Less than 30 minuts">
                  <span>Less than 30 minuts</span>
                </v-btn>
                <v-btn value="30-60 minutes">
                  <span>30-60 minutes</span>
                </v-btn>
                <v-btn value="More than 60 minutes">
                  <span>More than 60 minutes</span>
                </v-btn>
              </v-btn-toggle>
            </div>
            <div class="quation10">
              <h3>What type of exercises do you enjoy?What is your goal?</h3>

              <v-btn-toggle
                v-model="userPlanData.exercisesType"
                color="#1f4861"
                mandatory
                multiple
                class="exercises-type"
              >
                <v-btn value="Strength Training">
                  <v-icon>mdi-weight-lifter</v-icon>
                  <span>Strength Training</span>
                </v-btn>
                <v-btn value="Yoga or Pilates">
                  <v-icon>mdi-meditation</v-icon>
                  <span>Yoga or Pilates</span>
                </v-btn>
                <v-btn value="Cardio (Running, Cycling)">
                  <i class="fa-solid fa-person-running"></i>
                  <span>Cardio (Running, Cycling)</span>
                </v-btn>
                <v-btn value="Sports (Eg. Tennis, Swimming)">
                  <i class="fa-solid fa-person-swimming"></i>
                  <span>Sports (Eg. Tennis, Swimming)</span>
                </v-btn>
                <v-btn value="Other">
                  <i class="fa-solid fa-person"></i>
                  <span>Other</span>
                </v-btn>
              </v-btn-toggle>
              <v-text-field
                v-model="userPlanData.otherExercisesType"
                label="If Other, please specify"
                class="other-exercises-type"
              ></v-text-field>
            </div>
            <div class="quation11">
              <h3>What motivates you to stay healthy?</h3>

              <v-checkbox
                v-model="userPlanData.motivation"
                v-for="item in motivationTyps"
                :key="item.label"
                :label="item.label"
                :value="item.value"
                color="blue-darken-4"
              ></v-checkbox>
            </div>
          </div>
          <div class="submet">
            <router-link :to="{ name: 'home' }">
              <v-btn @click="generatePlanFunction"> Generate Your Plan </v-btn>
            </router-link>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from "vue";
import { generatePlanStore } from "../store/generatePlanuser";

const motivationTyps = ref([
  {
    label: "Setting and achieving goals",
    value: "Setting and achieving goals",
  },
  {
    label: "Tracking progress",
    value: "Tracking progress",
  },
  {
    label: "Competing with others",
    value: "Competing with others",
  },
  {
    label: "Enjoyment of the activity",
    value: "Enjoyment of the activity",
  },
  {
    label: "Social accountability",
    value: "Social accountability",
  },
]);

const userPlanData = reactive({
  age: "",
  gender: "",
  height: "",
  weight: "",
  fitnessLevel: "",
  weeklyWorkoutDays: "",
  workoutDuration: "",
  goal: "",
  dietaryRestrictions: [],
  preferredDiet: "",
  medicalConditions: [],
  activityLevel: "",
  otherDietaryRestrictions: "",
  othermedicalConditions: "",
  exercisesType: [],
  otherExercisesType: "",
  motivation: [],
});

const token = ref(null);
onMounted(() => {
  token.value = localStorage.getItem("authToken");
});

const generatePlanInstance = generatePlanStore();

const generatePlanFunction = async () => {
  const genderAsNumber = userPlanData.gender === "male" ? 0 : 1;
  const ageAsNumber = Number(userPlanData.age);
  const heightAsNumber = Number(userPlanData.height);
  const weightAsNumber = Number(userPlanData.weight);
  const dietaryRestrictionsAsString = userPlanData.dietaryRestrictions.join(", ");
  const medicalConditionsAsString = userPlanData.medicalConditions.join(", ");

  const fitnessLevelAsNumber = 
    userPlanData.fitnessLevel === "Beginner" ? 0 :
    userPlanData.fitnessLevel === "Intermediate" ? 1 :
    userPlanData.fitnessLevel === "Advanced" ? 2 : 0;

  const preferredDietAsNumber = 
    userPlanData.preferredDiet === "Balanced" ? 0 :
    userPlanData.preferredDiet === "Mediterranean" ? 1 :
    userPlanData.preferredDiet === "LowCarb" ? 2 :
    userPlanData.preferredDiet === "Dash" ? 3 :
    userPlanData.preferredDiet === "Keto" ? 4 : 0;

  const weeklyWorkoutDaysAsNumber = 
    userPlanData.weeklyWorkoutDays === "1 Day" ? 1 :
    userPlanData.weeklyWorkoutDays === "2 Days" ? 2 :
    userPlanData.weeklyWorkoutDays === "3 Days" ? 3 :
    userPlanData.weeklyWorkoutDays === "4 Days" ? 4 :
    userPlanData.weeklyWorkoutDays === "5 Days" ? 5 :
    userPlanData.weeklyWorkoutDays === "6 Days" ? 6 :
    userPlanData.weeklyWorkoutDays === "7 Days" ? 7 : 1;

  const goalAsNumber = 
    userPlanData.goal === "GainingMuscle" ? 0 :
    userPlanData.goal === "BurningFat" ? 1 :
    userPlanData.goal === "ImprovingHealth" ? 2 :
    userPlanData.goal === "ReducingStress" ? 3 : 0;

  const requestBody = {
    age: ageAsNumber,
    gender: genderAsNumber,
    height: heightAsNumber,
    weight: weightAsNumber,
    fitnessLevel: fitnessLevelAsNumber,
    weeklyWorkoutDays: weeklyWorkoutDaysAsNumber,
    workoutDuration: userPlanData.workoutDuration,
    goal: goalAsNumber,
    dietaryRestrictions: dietaryRestrictionsAsString,
    preferredDiet: preferredDietAsNumber,
    medicalConditions: medicalConditionsAsString,
  };

  const result = await generatePlanInstance.plangenerated(requestBody);
  if (result) {
    alert("✅ Plan generated successfully!");
  }
};
</script>


<style lang="scss" scoped>
.plan-ai {
  h1 {
    color: #1f4861;
    font-size: 35px;
    font-weight: 700;
    text-transform: capitalize;
    text-align: center;
    padding: 10px;
  }
  .quations {
    .quation1 {
      background-color: #f9fafa;
      padding: 10px;
      margin: 10px;
      border-radius: 20px;
      h3 {
        padding: 30px 5px;
        color: #3f4861;
      }
      .Gender {
        width: 100%;
        .v-btn {
          width: 50%;
          text-transform: none;
          background-color: transparent;
          border: 1px solid #3f4861;
          border-radius: 5px;
          font-weight: bold;
        }
      }
      .num {
        width: 100%;
        color: #1f4861;
      }
    }
    .quation2 {
      background-color: #f9fafa;
      padding: 10px;
      margin: 10px;
      border-radius: 20px;
      h3 {
        padding: 30px 5px;
        color: #3f4861;
      }
      .user-goal {
        width: 100%;
        display: flex;
        flex-direction: column;
        height: 300px;
        gap: 10px;
        .v-btn {
          justify-content: flex-start;
          flex-grow: 1;
          width: 100%;
          text-transform: none;
          border: 1px solid #3f4861;
          border-radius: 10px;
          font-weight: bold;
          background-color: white;
          span {
            padding-left: 5px;
            font-size: 18px;
          }
        }
      }
    }
    .quation3 {
      background-color: #f9fafa;
      padding: 10px;
      margin: 10px;
      border-radius: 20px;
      h3 {
        padding: 30px 5px;
        color: #3f4861;
      }
      .activity-level {
        width: 100%;
        display: flex;
        flex-direction: column;
        height: 350px;
        gap: 10px;
        .v-btn {
          justify-content: start;
          flex-grow: 1;
          width: 100%;
          text-transform: none;
          border: 1px solid #3f4861;
          border-radius: 10px;
          font-weight: bold;
          background-color: white;
        }
      }
    }
    .quation4 {
      background-color: #f9fafa;
      padding: 10px;
      margin: 10px;
      border-radius: 20px;
      h3 {
        padding: 30px 5px;
        color: #3f4861;
      }
      .dietary-restrictions {
        width: 100%;
        display: flex;
        flex-direction: column;
        height: 350px;
        gap: 10px;
        .v-btn {
          justify-content: flex-start;
          flex-grow: 1;
          width: 100%;
          text-transform: none;
          border: 1px solid #3f4861;
          border-radius: 10px;
          font-weight: bold;
          background-color: white;
          font-size: 18px;
        }
      }
      .other-dietary-restrictions {
        width: 100%;
        margin-top: 20px;
        background-color: white;
        border-radius: 10px;
        color: #1f4861;
      }
    }
    .quation5 {
      background-color: #f9fafa;
      padding: 10px;
      margin: 10px;
      border-radius: 20px;
      h3 {
        padding: 30px 5px;
        color: #3f4861;
      }
      .diet-kind {
        width: 100%;
        display: flex;
        flex-direction: column;
        height: 350px;
        gap: 10px;
        .v-btn {
          flex-grow: 1;
          width: 100%;
          text-transform: none;
          border: 1px solid #3f4861;
          border-radius: 10px;
          font-weight: bold;
          background-color: white;
          font-size: 18px;
        }
      }
    }
    .quation6 {
      background-color: #f9fafa;
      padding: 10px;
      margin: 10px;
      border-radius: 20px;
      h3 {
        padding: 30px 5px;
        color: #3f4861;
      }
      .medical-state {
        width: 100%;
        display: flex;
        flex-direction: column;
        height: 350px;
        gap: 10px;
        .v-btn {
          justify-content: flex-start;
          flex-grow: 1;
          width: 100%;
          text-transform: none;
          border: 1px solid #3f4861;
          border-radius: 10px;
          font-weight: bold;
          background-color: white;
          font-size: 18px;
        }
      }
      .other-medical-state {
        width: 100%;
        margin-top: 20px;
        background-color: white;
        border-radius: 10px;
        color: #1f4861;
      }
    }
    .quation7 {
      background-color: #f9fafa;
      padding: 10px;
      margin: 10px;
      border-radius: 20px;
      h3 {
        padding: 30px 5px;
        color: #3f4861;
      }
      .Fitness-level {
        width: 100%;
        display: flex;
        flex-direction: column;
        height: 200px;
        gap: 10px;
        .v-btn {
          justify-content: start;
          flex-grow: 1;
          width: 100%;
          text-transform: none;
          border: 1px solid #3f4861;
          border-radius: 10px;
          font-weight: bold;
          background-color: white;
          font-size: large;
        }
      }
    }
    .quation8 {
      background-color: #f9fafa;
      padding: 10px;
      margin: 10px;
      border-radius: 20px;
      h3 {
        padding: 30px 5px;
        color: #3f4861;
      }
      .workout-days {
        width: 100%;
        display: flex;
        flex-direction: column;
        height: 350px;
        gap: 10px;
        .v-btn {
          justify-content: start;
          flex-grow: 1;
          width: 100%;
          text-transform: none;
          border: 1px solid #3f4861;
          border-radius: 10px;
          font-weight: bold;
          background-color: white;
          font-size: 18px;
        }
      }
    }
    .quation9 {
      background-color: #f9fafa;
      padding: 10px;
      margin: 10px;
      border-radius: 20px;
      h3 {
        padding: 30px 5px;
        color: #3f4861;
      }
      .workout-period {
        width: 100%;
        display: flex;
        flex-direction: column;
        height: 200px;
        gap: 10px;
        .v-btn {
          flex-grow: 1;
          width: 100%;
          text-transform: none;
          border: 1px solid #3f4861;
          border-radius: 10px;
          font-weight: bold;
          background-color: white;
          font-size: 18px;
        }
      }
    }
    .quation10 {
      background-color: #f9fafa;
      padding: 10px;
      margin: 10px;
      border-radius: 20px;
      h3 {
        padding: 30px 5px;
        color: #3f4861;
      }
      .exercises-type {
        width: 100%;
        display: flex;
        flex-direction: column;
        height: 350px;
        gap: 10px;
        .v-btn {
          justify-content: flex-start;
          flex-grow: 1;
          width: 100%;
          text-transform: none;
          border: 1px solid #3f4861;
          border-radius: 10px;
          font-weight: bold;
          background-color: white;
          span {
            padding-left: 5px;
            font-size: 18px;
          }
        }
      }
      .other-exercises-type {
        width: 100%;
        margin-top: 20px;
        background-color: white;
        border-radius: 10px;
        color: #1f4861;
      }
    }
    .quation11 {
      background-color: #f9fafa;
      padding: 10px;
      margin: 10px;
      border-radius: 20px;
      h3 {
        padding: 30px 5px;
        color: #3f4861;
      }
    }
  }
  .submet {
    text-align: center;
    .v-btn {
      width: 40%;
      background-color: #2f4861;
      color: white;
      height: 70px;
      border-radius: 30px;
      font-size: 20px;
      font-weight: bold;
      text-decoration: none;
    }
  }
}
@media (max-width: 767px) {
  .plan-ai {
    .submet {
      .v-btn {
        width: 80%;

        height: 60px;

        font-size: 16px;
      }
    }
  }
}
</style>
