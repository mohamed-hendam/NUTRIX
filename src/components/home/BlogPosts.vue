<template>
  <div class="blogbosts" style="background-color: #f9f9f9">
    <h3>Blog Posts</h3>
    <p>
      Discover essential tips to maximize your workout results and reach your
      fitness goals faster.
    </p>
    <v-container>
      <v-row>
        <v-col cols="12" md="6">
          <router-link :to="{ name: 'Articles' }" class="router">
            <img src="../../assets/BlogBosts1.png" style="width: 100%" />
          </router-link>
        </v-col>
        <v-col cols="12" md="6">
          <v-container style="padding: 0">
            <v-row>
              <v-col cols="6" >
                <router-link :to="{ name: 'Articles' }" class="router">
                  <img src="../../assets/BlogBosts2.png" style="width: 100%" />
                </router-link>
                <router-link :to="{ name: 'Articles' }" class="router">
                  <img src="../../assets/BlogBosts3.png" style="width: 100%" />
                </router-link>
              </v-col>
              <v-col cols="6">
                <router-link :to="{ name: 'Articles' }" class="router">
                  <img src="../../assets/BlogBosts4.png" style="width: 100%" />
                </router-link>
                <router-link :to="{ name: 'Articles' }" class="router">
                  <img src="../../assets/BlogBosts5.png" style="width: 100%" />
                </router-link>
              </v-col>
            </v-row>
          </v-container>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>
<style scoped lang="scss">
.blogbosts {
  h3 {
    color: #2f4861;
    font-size: 40px;
    font-weight: 800;
    padding: 20px 20px 20px 10%;
  }
  p {
    color: #2f4861;
    text-align: center;
    padding: 15px 0;
  }
  .router {
    :hover {
      transform: scale(1.05, 1.05);
      transition: 0.4s all ease-in-out;
    }
  }
}
///////
@media (max-width: 990px) {
  .blogbosts {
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
  .blogbosts {
    h3 {
      color: #2f4861;
      font-size: 25px;
      font-weight: 700;
      padding: 20px 0px 0px 10%;
    }
  }
}
</style>
