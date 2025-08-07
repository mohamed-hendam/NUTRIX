<template>
  <div class="dialog">
    <v-dialog
      v-model="dialog"
      scrollable
      max-width="500px"
      max-height="600px"
      transition="dialog-transition"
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
                  <h3>Generate your diet and workout plan!</h3>

                  <v-divider></v-divider>
                  <p>
                    <i class="fa-solid fa-address-card"></i>Sign up with your
                    details to create personalized diet and workout plans.
                  </p>
                  <p>
                    <i class="fa-solid fa-shield"></i>Our system analyzes your
                    data to find the most effective and suitable plan.
                  </p>
                  <p>
                    <i class="fa-brands fa-stack-overflow"></i> Start achieving
                    your health goals with a plan tailored to your lifestyle.
                  </p>
                </div>
              </v-col>

              <v-col cols="12">
                <div class="button">
                  <v-btn @click="redirectToPlan"> Start Now</v-btn>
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
import { onMounted, ref, inject, computed } from "vue";
import { generatePlanStore } from "../../store/generatePlanuser";
import { useRouter } from "vue-router";

const emitter = inject("emitter");
const dialog = ref(false);
onMounted(() => {
  emitter.on("openMaindailog", () => {
    dialog.value = !dialog.value;
  });
});

const generatePlanInstance = generatePlanStore();
const router = useRouter();

const user = computed(() => generatePlanInstance.user);

const redirectToPlan = () => {
  if (user.value) {
    router.push({ name: "PlanAi" });
  } else {
    router.push({ name: "PlanAi" });
  }
};
</script>

<style lang="scss" scoped>
.mixed {
  h3 {
    color: #2f4861;
    font-size: 20px;
    font-weight: 700;
  }
  p {
    i {
      color: #2f4861;
      padding: 10px 10px 10px 0;
      font-size: 20px;
    }
    padding: 10px;
    color: rgba(0, 0, 0, 0.671);
  }
}

.button {
  text-align: center;
  .v-btn {
    background-color: #2f4861;
    font-weight: bold;
    color: white;
    width: 300px;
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
