import { defineStore } from "pinia";
import axios from "axios";
export const exerciseData = defineStore("exerciseData", {
  state: () => ({
    armData: [],
    chestData: [],
    absData: [],
    legData: [],
    backData: [],
    stretchesData: [],
  }),
  actions: {
    async getArm() {
      await axios
        .get("http://54.198.235.195:8080/api/Exercises/1")
        .then((res) => {
          this.armData = res.data;
        })
        .catch((err) => console.log(err));
    },
    async getChest() {
      await axios
        .get("http://54.198.235.195:8080/api/Exercises/2")
        .then((res) => {
          this.chestData = res.data;
        })
        .catch((err) => console.log(err));
    },
    async getAbs() {
      await axios
        .get("http://54.198.235.195:8080/api/Exercises/3")
        .then((res) => {
          this.absData = res.data;
        })
        .catch((err) => console.log(err));
    },

    async getLeg() {
      await axios
        .get("http://54.198.235.195:8080/api/Exercises/4")
        .then((res) => {
          this.legData = res.data;
        })
        .catch((err) => console.log(err));
    },
    async getBack() {
      await axios
        .get("http://54.198.235.195:8080/api/Exercises/5")
        .then((res) => {
          this.backData = res.data;
        })
        .catch((err) => console.log(err));
    },
    async getStretches() {
      await axios
        .get("http://54.198.235.195:8080/api/Exercises/6")
        .then((res) => {
          this.stretchesData = res.data;
        })
        .catch((err) => console.log(err));
    },
  },
});
