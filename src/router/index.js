import { createRouter, createWebHistory } from "vue-router";
import HomePage from "../views/HomePage.vue";
import SignupPage from "../views/SignupPage.vue";
import LoginPage from "../views/LoginPage.vue";
import WorkoutplansPage from "../views/WorkoutplansPage.vue";
import WorkoutCategory from "../views/WorkoutCategory.vue";
import WorkoutplanDetails from "../views/WorkoutplanDetails.vue";
import PlanAi from "../views/PlanAi.vue";
import DietplansPage from "../views/DietplansPage.vue";
import DietCategory from "../views/DietCategory.vue";
import RecipesPage from "../views/RecipesPage.vue";
import ArticlesPage from "../views/ArticlesPage.vue";
import MyplanPage from "../views/MyplanPage.vue";
import ExercisePage from "../views/ExercisePage.vue";
import MusleArm from "../views/MusleArm.vue";
import MusleChest from "../views/MusleChest.vue";
import MusleAbs from "../views/MusleAbs.vue";
import MusleLeg from "../views/MusleLeg.vue";
import MusleBack from "../views/MusleBack.vue";
import MusleStretching from "../views/MusleStretching.vue";
import ChallengesPage from "../views/ChallengesPage.vue";
import ChallengeLevel from "../views/ChallengeLevel.vue";
import RecommendationsPage from "../views/RecommendationsPage.vue";
import DrinkWater from "../views/DrinkWater.vue";
import ChatbotPage from "../views/ChatbotPage.vue";
const routes = [
  {
    path: "/",
    name: "home",
    component: HomePage,
  },
  {
    path: "/Signup",
    name: "Signup",
    component: SignupPage,
  },

  {
    path: "/Login",
    name: "Login",
    component: LoginPage,
  },
  {
    path: "/Workoutplans",
    name: "Workoutplans",
    component: WorkoutplansPage,
  },
  {
    path: "/WorkoutCategory/:id",
    name: "WorkoutCategory",
    component: WorkoutCategory,
  },
  {
    path: "/WorkoutplanDetails/:id",
    name: "WorkoutplanDetails",
    component: WorkoutplanDetails,
  },
  {
    path: "/PlanAi",
    name: "PlanAi",
    component: PlanAi,
  },
  {
    path: "/Dietplans",
    name: "Dietplans",
    component: DietplansPage,
  },
  {
    path: "/DietCategory/:id",
    name: "DietCategory",
    component: DietCategory,
  },
  {
    path: "/RecipesPage/:id",
    name: "RecipesPage",
    component: RecipesPage,
  },
  {
    path: "/Articles",
    name: "Articles",
    component: ArticlesPage,
  },
  {
    path: "/MyPlan",
    name: "MyPlan",
    component: MyplanPage,
  },
  {
    path: "/Exercise",
    name: "Exercise",
    component: ExercisePage,
  },

  {
    path: "/Arm-Mucle",
    name: "MusleArm",
    component: MusleArm,
  },

  {
    path: "/Chest-Mucle",
    name: "MusleChest",
    component: MusleChest,
  },

  {
    path: "/Abs-Mucle",
    name: "MusleAbs",
    component: MusleAbs,
  },

  {
    path: "/leg-Mucle",
    name: "MusleLeg",
    component: MusleLeg,
  },

  {
    path: "/back-Mucle",
    name: "MusleBack",
    component: MusleBack,
  },

  {
    path: "/stretching-Mucle",
    name: "MusleStretching",
    component: MusleStretching,
  },

  {
    path: "/ChallengesPage/:id",
    name: "ChallengesPage",
    component: ChallengesPage,
  },

  {
    path: "/ChallengeLevel",
    name: "ChallengeLevel",
    component: ChallengeLevel,
  },
  {
    path: "/RecommendationsPage",
    name: "RecommendationsPage",
    component: RecommendationsPage,
  },

  {
    path: "/DrinkWater",
    name: "DrinkWater",
    component: DrinkWater,
  },

  {
    path: "/ChatbotPage",
    name: "ChatbotPage",
    component: ChatbotPage,
  },
];
const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return {
        ...savedPosition,
        behavior: "smooth",
      };
    } else {
      return {
        top: 0,
        behavior: "smooth",
      };
    }
  },
});
router.beforeEach((to, from, next) => {
  document.title = to.name;
  next();
});
export default router;
