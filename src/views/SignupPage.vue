<template>
  <div class="sign-up">
    <v-container>
      <v-row>
        <v-col cols="12" class="close">
          <router-link to="/"><v-icon>mdi-close</v-icon></router-link>
        </v-col>
        <v-col cols="12" class="text-center py-0">
          <h1>Welcome!</h1>
          <p>
            Sign up now and start exploring all that our app has to offer. We
            are excited to welcome you to our community.
          </p>
        </v-col>
      </v-row>
      <v-row>
        <v-col cols="12">
          <div class="form">
            <input
              type="text"
              v-model="signUpData.name"
              placeholder="Username"
              required
            />

            <input
              type="email"
              v-model="signUpData.email"
              placeholder="E-mail"
              required
            />

            <input
              type="password"
              v-model="signUpData.password"
              placeholder="Password"
              required
            />

            <input
              type="password"
              v-model="signUpData.confirmPassword"
              placeholder="Confirm password"
              required
            />
            <router-link
              style="text-decoration: none"
              :to="{ name: 'PlanAi' }"
            >
              <input type="submit" @click="handleSignUp" value="Sign Up" />
            </router-link>
          </div>
        </v-col>
        <v-col cols="12" class="text-center">
          <span class="account-quation">You Have Already Account ?</span>
          <router-link :to="{ name: 'Login' }" class="login">
            Log In !
          </router-link>
        </v-col></v-row
      >
    </v-container>
  </div>
</template>

<script setup>
import { reactive } from "vue";
import { signUpStore } from "../store/signUpuser";
import { useRouter } from "vue-router";
const router = useRouter();
// Data for sign-up form
const signUpData = reactive({
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
});

const signUpStoreInstance = signUpStore();

// Methods
const handleSignUp = async () => {
  if (signUpData.password !== signUpData.confirmPassword) {
    alert("Passwords do not match! Please confirm your password correctly.");
    return; 
  }

  const formData = new FormData();
  formData.append("username", signUpData.name);
  formData.append("email", signUpData.email);
  formData.append("password", signUpData.password);

  const succes = await signUpStoreInstance.signUp(formData);
  if (succes) {
    setTimeout(() => {
      router.push("/Login");
    }, 2000);
  }
};
</script>

<style scoped lang="scss">
.sign-up {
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
    padding-top: 0;
  }
  p {
    font-weight: 400;
    color: rgba(47, 72, 97, 0.7);
  }

  .form {
    input[type="email"],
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
  .login {
    text-decoration: none;
    color: #2f4861;
    font-size: 20px;

    &:hover {
      text-decoration: underline;
    }
  }
}

@media (max-width: 767px) {
  .sign-up {
    p {
      font-size: 14px;
    }
    .form {
      input[type="email"],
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
