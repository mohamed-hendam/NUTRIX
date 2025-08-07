import { defineStore } from "pinia";
import axios from "axios";

export const myPlan = defineStore("myPlan", {
  state: () => ({
    myWorkoutData: [],
    myDietData: [],
  }),
  actions: {
    async getWorkout() {
      const token = localStorage.getItem("authToken");
      const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      };

      try {
        const res = await axios.get(
          "http://54.198.235.195:8080/api/Plan/workout",
          { headers }
        );
        this.myWorkoutData = res.data;
      } catch (err) {
        console.error(
          "Error fetching workout plan:",
          err.response?.data || err.message
        );
      }
    },

    async getDiet() {
      const token = localStorage.getItem("authToken");
      const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      };

      try {
        const res = await axios.get(
          "http://54.198.235.195:8080/api/Plan/diet",
          { headers }
        );
        this.myDietData = res.data;
      } catch (err) {
        console.error(
          "Error fetching diet plan:",
          err.response?.data || err.message
        );
      }
    },
  },
});
