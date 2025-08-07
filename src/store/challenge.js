import { defineStore } from "pinia";
import axios from "axios";

export const challengePlans = defineStore("challengePlans", {
  state: () => ({
    challengeData: [],
    levelData: {},
    completedLevels: [],
  }),

  actions: {
    async getChallenge() {
      const token = localStorage.getItem("authToken");
      const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      };

      try {
        const res = await axios.get(
          "http://54.198.235.195:8080/api/Challenge",
          { headers }
        );
        this.challengeData = res.data;
      } catch (err) {
        console.error(
          "Error fetching challenges:",
          err.response?.data || err.message
        );
      }
    },

    async getLevel(id) {
      const token = localStorage.getItem("authToken");
      const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      };

      try {
        const res = await axios.get(
          `http://54.198.235.195:8080/api/Challenge/level/${id}`,
          { headers }
        );
        this.levelData = res.data;
      } catch (err) {
        console.error(
          "Error fetching challenge level:",
          err.response?.data || err.message
        );
      }
    },

    async completeDay(dayNumber) {
      const token = localStorage.getItem("authToken");
      const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      };

      try {
        const res = await axios.post(
          `http://54.198.235.195:8080/api/Challenge/day/${dayNumber}/complete`,
          {},
          { headers }
        );
        return true;
      } catch (err) {
        console.error(
          "Failed to complete day:",
          err.response?.data || err.message
        );
        return false;
      }
    },

    markLevelAsCompleted(levelId) {
      if (!this.completedLevels.includes(levelId)) {
        this.completedLevels.push(levelId);
      }
    },

    isLevelUnlocked(levelId) {
      return this.completedLevels.includes(levelId) || levelId === 1;
    },
  },
});
