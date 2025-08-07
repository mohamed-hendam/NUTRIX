<template>
  <div class="water-dialog">
    <v-dialog
      v-model="dialog"
      scrollable
      max-width="500px"
      max-height="600px"
      persistent
      transition="dialog-bottom-transition"

    >
      <v-icon
        @click="dialog = !dialog"
        style="
          background-color: #2f4861;
          color: whitesmoke;
          font-size: 30px;
          position: absolute;
          right: -20px;
          top: -20px;
          z-index: 10;
          padding: 20px;
          border-radius: 50%;
        "
      >
        mdi-close
      </v-icon>
      <v-card class="rounded-xl">
        <v-card-item class="pa-3 border-lg rounded-xl">
          <v-container>
            <v-row>
              <v-col cols="12">
                <div class="mixed">
                  <h3>Choose your cup</h3>
                  <v-divider></v-divider>
                  <div class="option">
                    <v-card
                      v-for="(cup, index) in options"
                      :key="index"
                      @click="chooseCup(cup)"
                    >
                      <img :src="cup.image" />
                    </v-card>
                  </div>
                </div>
              </v-col>
            </v-row>
          </v-container>
        </v-card-item>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { onMounted, ref, inject } from "vue";
const dialog = ref(false);
const emitter = inject("emitter");

onMounted(() => {
  emitter.on("openWaterDialog", () => {
    dialog.value = !dialog.value;
  });
});

import option1 from "../../assets/water-option1.png";
import option2 from "../../assets/water-option2.png";
import option3 from "../../assets/water-option3.png";
import option4 from "../../assets/water-option4.png";
import option5 from "../../assets/water-option5.png";
import option6 from "../../assets/water-option6.png";
import option7 from "../../assets/water-option7.png";
import option8 from "../../assets/water-option8.png";

const options = [
  { image: option1, value: 100 },
  { image: option2, value: 125 },
  { image: option3, value: 150 },
  { image: option4, value: 175 },
  { image: option5, value: 200 },
  { image: option6, value: 300 },
  { image: option7, value: 400 },
  { image: option8, value: 600 },
];
const selectedCups = ref([]); //  لحفظ الكوب المختار

function chooseCup(cup) {
  const existing = JSON.parse(localStorage.getItem("selectedCups") || "[]");

  const now = new Date();
  const selectedCup = {
    ...cup, // يحتوي على image و value
    time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };

  existing.push(selectedCup);
  localStorage.setItem("selectedCups", JSON.stringify(existing));
  emitter.emit("cupSelected", selectedCup);
  dialog.value = false;
}

</script>

<style lang="scss" scoped>
.mixed {
  h3 {
    color: #2f4861;
    font-size: 20px;
    font-weight: 700;
  }
  .option {
    padding: 10px;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    justify-content: space-evenly;
    .v-card {
      cursor: pointer;
      width: fit-content;
      padding: 2px;
      img {
        max-width: 100%;
      }
      :hover {
        transform: scale(1.05, 1.05);
        transition: 0.4s all ease-in-out;
      }
    }
  }
}

// medai quaries
@media (max-width: 990px) {
}
@media (max-width: 767px) {
  .mixed {
    padding: 0;
    h3 {
      font-size: 20px;
      font-weight: 700;
    }
    p {
      padding: 2px;
    }
  }
}
</style>
