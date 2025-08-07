import { defineStore } from "pinia";
import axios from "axios";

export const dietPlans = defineStore("dietPlans", {
  state: () => ({
    dietData: [],        
    detailPlan: [],
    mealplan: [],
  }),

  actions: {
    async getDiet() {
      try {
        const res = await axios.get("http://54.198.235.195:8080/api/GeneralPlans/diet");
        this.dietData = res.data;
      } catch (err) {
      }
    },

    async getplanDetail(id) {
      try {
        const res = await axios.get(`http://54.198.235.195:8080/api/GeneralPlans/diet/${id}`);
        this.detailPlan = res.data;
      } catch (err) {
      }
    },

        async getmeal(id) {
      try {
        const res = await axios.get(`http://54.198.235.195:8080/api/GeneralPlans/diet/meal/${id}`);
        this.mealplan = res.data;
      } catch (err) {
      }
    },
  },
});

