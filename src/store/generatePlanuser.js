import { defineStore } from "pinia";
import axios from "axios";

export const generatePlanStore = defineStore("generatePlanStore", {
  state: () => ({
    user: null,
    token: localStorage.getItem("authToken") || null,
    isLoading: false,
    error: null,
  }),
  actions: {
    async plangenerated(data) {
      this.isLoading = true;
      this.error = null;
      const AuthToken = localStorage.getItem("authToken");

      try {
        const res = await axios.post(
          "http://54.198.235.195:8080/api/User/profile",
          data, 
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${AuthToken}`,
            },
          }
        );
        return true;
      } catch (error) {
        console.error(
          "Error generating plan",
          error.response?.data || error.message
        );
        this.error = error;
        return false;
      } finally {
        this.isLoading = false;
      }
    },
  },
});


