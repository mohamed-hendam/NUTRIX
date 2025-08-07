<template>
  <div class="log-in">
    <v-container>
      <v-row>
        <v-col cols="12" class="close">
          <router-link to="/"><v-icon>mdi-close</v-icon></router-link>
        </v-col>
        <v-col cols="12" class="text-center py-0">
          <h1>Welcome back!</h1>
          <p>
            We are excited to have you back, can not wait to see what have you
            been up to since you last logged in.
          </p>
        </v-col>
      </v-row>

      <v-row>
        <v-col cols="12 py-0">
          <form class="form" @submit.prevent="handleLogin">
            <input
              v-model="loginData.username"
              type="text"
              placeholder="Username"
              required
            />
            <input
              v-model="loginData.password"
              type="password"
              placeholder="Password"
              required
            />
            <input type="submit" value="Log In" />
          </form>
        </v-col>

        <v-col cols="12" class="text-center py-0">
          <span class="account-quation">You Do Not have Account? </span>
          <router-link class="signup" :to="{ name: 'Signup' }">
            Sign Up!
          </router-link>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup>
import { reactive } from "vue";
import { useRouter } from "vue-router";
import { logInStore } from "../store/logInuser";

const loginData = reactive({
  username: "",
  password: "",
});
const logInStoreInstance = logInStore();
const router = useRouter();

const handleLogin = async () => {
  const jsonData = {
    username: loginData.username,
    password: loginData.password,
  };

  const success = await logInStoreInstance.login(jsonData);
  if (success) {
    setTimeout(() => {
      router.push("/home");
    }, 2000);
  }
};
</script>

<style scoped lang="scss">
.log-in {
  background-color: white;

  .close {
    text-align: end;
    padding: 0 10px;

    .v-icon {
      font-size: 40px;
      font-weight: 800;
      color: #2f4861;
    }
  }

  h1 {
    font-size: 40px;
    font-weight: 900;
    color: #2f4861;
    padding-bottom: 10px;
    padding-top: 0;
  }
  p {
    font-weight: 400;
    color: rgba(47, 72, 97, 0.7);
  }
  .form {
    input[type="text"],
    input[type="password"] {
      background-color: #f7f7f7;
      width: 80%;
      height: 60px;
      border-radius: 20px;
      padding: 10px;
      margin: 10px auto;
      display: block;

      &:focus {
        border: 0;
        outline: none;
        box-shadow: 2px 0px 17px rgb(47, 72, 97);
      }
    }

    input[type="submit"] {
      display: block;
      width: 40%;
      height: 50px;
      margin: 20px auto 0;
      background-color: #2f4861;
      color: white;
      border-radius: 30px;
      border: none;
      cursor: pointer;

      &:hover {
        background-color: #1f3551;
      }
    }
  }
  .or-divider {
    margin: 1px auto;
    display: flex;
    width: 40%;
    justify-content: center;
    align-items: center;
    span {
      color: #1f3551;
      font-weight: bold;
      padding-left: 20px;
      padding-right: 20px;
    }
  }
  .google-sign {
    margin: 10px auto;
    width: 40%;
    margin: 0 auto;

    .v-btn {
      background-color: #fff;
      width: 100%;
      color: #2f4861;
      border: 1px solid #1f3551;
      border-radius: 30px;
      height: 50px;
      text-transform: none;
      margin: 0;

      span {
        padding-left: 10px;
        font-weight: bold;
      }
    }
  }
  .account-quation {
    color: rgb(47, 72, 97);
  }
  .signup {
    text-decoration: none;
    color: #2f4861;
    font-size: 20px;

    &:hover {
      text-decoration: underline;
    }
  }
}
@media (max-width: 767px) {
  .log-in {
    p {
      font-size: 14px;
    }
    .form {
      input[type="text"],
      input[type="password"] {
        width: 100%;
      }
      input[type="submit"] {
        width: 80%;
      }
    }
    .or-divider {
      width: 80%;
    }
    .google-sign {
      width: 80%;
    }
  }
}
</style>
