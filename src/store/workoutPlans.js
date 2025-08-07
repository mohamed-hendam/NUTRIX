import { defineStore } from "pinia";
import axios from "axios";

export const workoutPlans = defineStore("workoutPlans", {
  state: () => ({
    workoutData: [],        
    detailPlan: [],
    exerciseplan: [],
  }),

  actions: {
    async getWorkout() {
      try {
        const res = await axios.get("http://54.198.235.195:8080/api/GeneralPlans/workout");
        this.workoutData = res.data;
      } catch (err) {
        console.log(err);
      }
    },

    async getplanDetail(id) {
      try {
        const res = await axios.get(`http://54.198.235.195:8080/api/GeneralPlans/workout/${id}`);
        this.detailPlan = res.data;
      } catch (err) {
        console.log(err);
      }
    },

        async getExercise(id) {
      try {
        const res = await axios.get(`http://54.198.235.195:8080/api/GeneralPlans/workout/exercise/${id}`);
        this.exerciseplan = res.data;
      } catch (err) {
        console.log(err);
      }
    },
  },
});

