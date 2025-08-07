<template>
  <div class="challenge">
    <v-dialog
      v-model="dialog"
      scrollable
      max-width="500px"
      max-height="600px"
      transition="dialog-top-transition"
      persistent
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
                  <img src="../../assets/challenge-dialog-start.png" alt="" />
                  <h3>An exciting journey awaits.</h3>
                  <h3>Step in, Stay sharp and enjoy the adventure.</h3>
                </div>
              </v-col>

              <v-col cols="12">
                <div class="button">
                  <v-btn @click="dialog = !dialog"> Start Challenge</v-btn>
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
import { ref, onMounted } from "vue";

const dialog = ref(false);

function openDialog() {
  setTimeout(() => {
    dialog.value = true;
  }, 500);
}

onMounted(() => {
  openDialog();
});
</script>

<style lang="scss" scoped>
.mixed {
  text-align: center;
  img {
    width: 60%;
    height: 220px;
    text-align: center;
    margin: 10px auto;
  }
  h3 {
    color: #2f4861;
    padding: 10px;
  }
}

.button {
  text-align: center;
  .v-btn {
    background-color: #2f4861;
    font-weight: bold;
    color: white;
    width: 300px;
    height: 50px;
    font-size: 18px;
    border-radius: 30px;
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
