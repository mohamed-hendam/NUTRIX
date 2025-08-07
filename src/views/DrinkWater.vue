<template>
  <waterDialog />
  <div class="water-drink">
    <div class="upper-img">
      <img src="../assets/recipe1.png" class="main-graund" />
      <div class="content">
        <v-container>
          <div class="image">
            <img src="../assets/water-drink.png" />
          </div>
          <div class="bar">
            <div class="item">
              <div class="text-center">
                <v-progress-circular
                  :model-value="(totalDrunk / dailyGoal) * 100"
                  :rotate="360"
                  :size="60"
                  :width="5"
                  color="#3f4861"
                >
                  <template v-slot:default
                    >{{
                      Math.floor((totalDrunk / dailyGoal) * 100)
                    }}%
                    </template
                  >
                </v-progress-circular>
              </div>
              <span>2000ml daily </span>
            </div>
            <v-divider
              vertical
              :thickness="2"
              class="border-opacity-50"
            ></v-divider>
            <div class="item">
                <div class="text-center">
                <v-progress-circular
                  :model-value="(totalDrunk / averageGoal) * 100"
                  :rotate="360"
                  :size="60"
                  :width="5"
                  color="#3f4861"
                >
                  <template v-slot:default
                    >{{
                      Math.floor((totalDrunk / averageGoal) * 100)
                    }}%
                    </template
                  >
                </v-progress-circular>
              </div>
              <span> 2500ml average </span>
            </div>
            <v-divider
              vertical
              :thickness="2"
              class="border-opacity-50"
            ></v-divider>
            <div class="item">
                <div class="text-center">
                <v-progress-circular
                  :model-value="(totalDrunk / totalGoal) * 100"
                  :rotate="360"
                  :size="60"
                  :width="5"
                  color="#3f4861"
                >
                  <template v-slot:default
                    >{{
                      Math.floor((totalDrunk / totalGoal) * 100)
                    }}%
                    </template
                  >
                </v-progress-circular>
              </div>
              <span> 3000 ml total </span>
            </div>
          </div>
        </v-container>
      </div>
    </div>
    <v-container>
      <div class="main-content">
        <h1>Today’s records</h1>
        <div class="input-data">
          <v-btn @click="openDialog"
            ><i class="fa-solid fa-stopwatch"></i> Add your drink</v-btn
          >
        </div>
        <v-divider></v-divider>
        <v-divider></v-divider>
        <div class="output-data">
          <div class="result-page" v-if="cupImages.length">
            <div v-for="(cup, index) in cupImages" :key="index" class="data">
              <!-- <img :src="cup.image" alt="cup" style="width: 80px" /> -->
              <div class="flex">
                <div class="info">
                  <p>
                    <i class="fa-solid fa-droplet"></i>
                    {{ cup.value }} ml
                  </p>
                </div>
                <div class="time">
                  <span>{{ cup.time }}</span>
                  <v-btn @click="removeCup(index)"
                    ><i class="fa-solid fa-xmark"></i
                  ></v-btn>
                </div>
              </div>

              <v-divider></v-divider>
            </div>
          </div>
          <h2 class="no-data" v-else>No cup has been selected yet.</h2>
        </div>
      </div>
    </v-container>
  </div>
</template>

<script setup>
import { ref, onMounted, inject } from "vue";
import waterDialog from "../components/dialogs/WaterDailog.vue";
const emitter = inject("emitter");
const openDialog = () => {
  emitter.emit("openWaterDialog");
};

const cupImages = ref([]); // مصفوفة لحفظ الكؤوس

const removeCup = (index) => {
  // الحصول على البيانات المحفوظة من localStorage
  let savedCups = JSON.parse(localStorage.getItem("selectedCups") || "[]");

  // حذف الكوب من المصفوفة باستخدام الـ index
  savedCups.splice(index, 1);

  // تحديث localStorage بعد الحذف
  localStorage.setItem("selectedCups", JSON.stringify(savedCups));

  // تحديث المصفوفة في Vue
  cupImages.value = savedCups;
  calculateTotal(); // نحسب المجموع بعد الحذف
};
onMounted(() => {
  const saved = JSON.parse(localStorage.getItem("selectedCups") || "[]");
  cupImages.value = saved;
  calculateTotal(); // نحسب المجموع أول مرة

  // الاستماع لأي كوب جديد يتم اختياره
  emitter.on("cupSelected", (selected) => {
    cupImages.value.push(selected);
    localStorage.setItem("selectedCups", JSON.stringify(cupImages.value));
    calculateTotal(); // نحسب المجموع بعد الإضافة
  });
});

//

const totalDrunk = ref(0); // كمية الماء التي شربها المستخدم
const dailyGoal = 2000; // الهدف اليومي 2000 مل
const averageGoal = 2500; // الهدف اليومي 2000 مل
const totalGoal = 3000; // الهدف اليومي 2000 مل

const calculateTotal = () => {
  // اعادة حساب المجموع من الكؤوس
  totalDrunk.value = cupImages.value.reduce((sum, cup) => {
    return sum + Number(cup.value);
  }, 0);
};
</script>

<style scoped lang="scss">
.water-drink {
  .upper-img {
    position: relative;
    .main-graund {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .content {
      position: absolute;
      top: 5%;
      left: 10%;
      width: 80%;
      .image {
        text-align: center;

        img {
          height: 500px;
          width: 100%;
        }
      }
      .bar {
        background-color: white;
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-radius: 20px;
        padding: 30px;
        width: 80%;
        position: relative;
        left: 10%;
        top: -45px;

        .item {
          i {
            font-size: 20px;
            color: #2f4861;
          }
          span {
            font-size: 20px;
            color: #2f4861;
          }
        }
      }
    }
  }

  .main-content {
    margin: 20px auto 50px;
    padding: 10px;
    border: 1px solid #3f4861;
    border-radius: 20px;
    h1 {
      color: #2f4861;
      padding: 10px;
      text-align: center;
    }
    .input-data {
      text-align: center;
      .v-btn {
        width: 60%;
        height: 60px;
        font-size: 20px;
        background-color: white;
        color: #2f4861;
        margin: 10px;
      }
    }
    .output-data {
      .result-page {
        .data {
          color: #2f4861;
          padding: 20px;
          .flex {
            display: flex;
            justify-content: space-between;
            padding: 15px;
            .info {
              font-size: 20px;
              i {
                color: #90e0fe;
                margin-right: 5px;
                font-size: 25px;
              }
            }

            .time {
              span {
                font-size: 20px;
                margin-right: 15px;
              }
              .v-btn {
                background: #2f4861;
                color: white;
                width: 30px;
                height: 50px;
                border-radius: 50%;
                padding: 0;
                i {
                  font-size: 20px;
                }
              }
            }
          }
        }
      }
      .no-data {
        padding: 20px;
        text-align: center;
        color: #2f4861;
      }
    }
  }
}

// medai quaries
// @media (max-width: 990px) {
//   .water-drink {
//     .upper-img {
//       height: 85vh;

//       .content {
//         width: 100%;

//         .bar {
//           padding: 10px;
//           width: 100%;
//           left: 0%;

//           .item {
//             i {
//               font-size: 15px;
//             }
//             span {
//               font-size: 15px;
//             }
//           }
//         }
//       }
//     }
//   }
// }
// @media (max-width: 767px) {
// }
</style>
