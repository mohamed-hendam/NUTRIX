<template>
  <div class="dietrec">
    <h3>Recommendations</h3>
    <v-container grid-list-xs>
      <swiper
        :modules="modules"
        :pagination="{ el: '.swiper-pagination', clickable: true }"
        :slides-per-view="1"
        :space-between="20"
        style="padding: 40px 30px"
        :navigation="{ prevIcon: '.swiper-prev', nextIcon: '.swiper-next' }"
        :autoplay="{
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }"
        :breakpoints="breakpoints"
        :loop="true"
      >
        <swiper-slide>
          <router-link :to="{ name: 'WorkoutCategory', params: { id: -14 } }">
            <img src="../../assets/recomendation1.png" style="width: 100%" />
          </router-link>
        </swiper-slide>
        <swiper-slide>
          <router-link :to="{ name: 'DietCategory', params: { id: -14 } }">
            <img src="../../assets/recomendation2.png" style="width: 100%" />
          </router-link>
        </swiper-slide>
        <swiper-slide>
          <router-link :to="{ name: 'WorkoutCategory', params: { id: -11 } }">
            <img src="../../assets/recomendation3.png" style="width: 100%" />
          </router-link>
        </swiper-slide>
        <swiper-slide>
          <router-link :to="{ name: 'DietCategory', params: { id: -12 } }">
            <img src="../../assets/recomendation4.png" style="width: 100%" />
          </router-link>
        </swiper-slide>
        <swiper-slide>
          <router-link :to="{ name: 'DietCategory', params: { id: -15 } }">
            <img src="../../assets/recomendation5.png" style="width: 100%" />
          </router-link>
        </swiper-slide>
        <swiper-slide>
          <router-link :to="{ name: 'WorkoutCategory', params: { id: -5 } }">
            <img src="../../assets/recomendation6.png" style="width: 100%" />
          </router-link>
        </swiper-slide>
        <swiper-slide>
          <router-link :to="{ name: 'WorkoutCategory', params: { id: -9 } }">
            <img src="../../assets/recomendation7.png" style="width: 100%" />
          </router-link>
        </swiper-slide>
        <div class="swiper-prev"></div>
        <div class="swiper-next"></div>
        <div class="swiper-pagination"></div>
      </swiper>
    </v-container>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { Navigation, Pagination, Scrollbar, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/vue";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
const modules = [Navigation, Pagination, Scrollbar, Autoplay];
const breakpoints = ref({
  0: {
    slidesPerView: 2,
  },
  580: {
    slidesPerView: 2,
  },
  767: {
    slidesPerView: 3,
  },
  990: {
    slidesPerView: 4,
  },
});

import { workoutPlans } from "../../store/workoutPlans";

const myworkoutPlans = workoutPlans();
const myworkoutData = computed(() => myworkoutPlans.workoutData);
onMounted(async () => {
  await myworkoutPlans.getWorkout();
});
</script>

<style lang="scss">
.dietrec {
  background-color: white;
  margin: auto;

  h3 {
    color: #2f4861;
    font-size: 40px;
    font-weight: 800;
    padding: 20px 20px 20px 10%;
  }
  .swiper-button-next,
  .swiper-button-prev {
    width: 35px;
    height: 35px;
    top: 40%;
    &::after {
      font-size: 20px;
      background-color: #2f4861;
      color: white;
      padding: 10px;
      border-radius: 50%;
    }
  }
  .swiper-pagination-bullet {
    width: 12px;
    height: 12px;
  }
}
///////
@media (max-width: 990px) {
  .dietrec {
    h3 {
      color: #2f4861;
      font-size: 25px;
      font-weight: 700;
      padding: 10px 10px 10px 10%;
    }
  }
}
///////
@media (max-width: 767px) {
  .dietrec {
    h3 {
      color: #2f4861;
      font-size: 25px;
      font-weight: 700;
      padding: 0px 10px 10px 5%;
    }
  }
}
</style>
