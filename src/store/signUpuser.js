import { defineStore } from "pinia";
import axios from "axios";
import { toast } from "vue3-toastify";

export const signUpStore = defineStore("signUpStore", {
  state: () => ({
    user: null,
    token: localStorage.getItem("authToken") || null,

    isLoading: false,
    error: null,
  }),
  actions: {
    async signUp(data) {
      this.isLoading = true;
      this.error = null;

      try {
        const response = await axios.post(
          "http://54.198.235.195:8080/api/Auth/register",
          data,
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        console.log("response", response);

        if (!response.data) {
          throw new Error("No token received from server.");
        }

        this.token = response.data.token;

        localStorage.setItem("authToken", response.data.token);
        toast.success("Registration completed successfully!");
      } catch (error) {
        const errors = error.response?.data?.errors;
        const fallbackMessage =
          error.response?.data?.message || "An unexpected error occurred";

        if (Array.isArray(errors)) {

          errors.forEach((msg) => toast.error(msg));
        } else if (errors && typeof errors === "object") {
          for (const [field, messages] of Object.entries(errors)) {
            messages.forEach((msg) => toast.error(`${field}: ${msg}`));
          }
        } else {
          toast.error(fallbackMessage);
        }
      } finally {
        this.isLoading = false;
      }
    },
  },
});
