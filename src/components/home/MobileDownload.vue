<template>
  <div class="mobile">
    <v-container>
      <v-row>
        <v-col cols="12" md="8" class="col1">
          <div class="cont">
            <h2>
              Make it more easier and unlock your goals with our application
            </h2>
          </div>
          <v-btn> Download Now</v-btn>
        </v-col>
        <v-col cols="12" md="4" class="col2">
          <div>
            <img src="../../assets/mobiledownload.png" />
          </div>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>
<style lang="scss" scoped>
.mobile {
  background-color: #f9f9f9;
  text-align: center;
  .col1 {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 10%;
    .cont {
      h2 {
        color: #2f4861;
      }
    }
    .v-btn {
      border-radius: 30px;
      width: 50%;
      height: 60px;
      background-color: #2f4861;
      color: white;
      font-size: 18px;
      font-weight: 700;
    }
  }
  .col2 {
    img {
      height: 550px;
    }
  }
}
@media (max-width: 767px) {
  .mobile {
    .col1 {
      .v-btn {
        margin: 20px;
      }
    }
    .col2 {
      img {
        height: 400px;
      }
    }
  }
}
</style>
