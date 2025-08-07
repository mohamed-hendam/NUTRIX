<template>
  <div class="upper-page">
    <img src="../../assets/upperdiet.png" />
    <div class="content">
      <h1>
        Your <span>journey</span> to health and fitness starts here
        <i class="fa-solid fa-bolt"></i>
      </h1>
      <p>
        Your personalized diet plan is tailored to your goals and nutritional
        needs, helping you stay on track and achieve results.
      </p>
      <router-link class="router" :to="{ name: 'PlanAi' }">
        <v-btn>Update Your Plan</v-btn>
      </router-link>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.upper-page {
  height: 45%;
  position: relative;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .content {
    color: white;
    padding: 10px;
    position: absolute;
    top: 30%;
    left: 10%;
    width: 33%;
    h1 {
      font-size: 30px;
      font-weight: bold;
      span {
        color: #cc4e17;
      }
      i {
        color: #cc4e17;
      }
    }
    p {
      font-size: 14px;
    }
    .router {
      text-decoration: none;
      .v-btn {
        border-radius: 30px;
        width: 60%;
        background-color: #2f4861;
        color: white;
      }
    }
  }
}
// medai quaries
@media (max-width: 990px) {
  .upper-page {
    height: 500px;
    .content {
      padding: 10px;
      width: 60%;
      h1 {
        font-size: 28px;
      }
      .v-btn {
        font-size: 13px;
        width: 50%;
      }
    }
  }
}

@media (max-width: 767px) {
  .upper-page {
    height: 500px;
    .content {
      padding: 5px;
      width: 80%;
      h1 {
        font-size: 18px;
      }
      p {
        font-size: 11px;
        padding-bottom: 5px;
      }
      .v-btn {
        font-size: 11px;
        width: 50%;
        text-transform: none;
      }
    }
  }
  .bannerfoot {
    .colo {
      border-right: 0;
    }
  }
}
</style>
