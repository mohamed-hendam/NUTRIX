import { defineStore } from "pinia";
import axios from "axios";
import { toast } from "vue3-toastify";

export const logInStore = defineStore("logInStore", {
  state: () => ({
    user: null,
    token: localStorage.getItem("authToken") || null,
    isLoading: false,
    error: null,
  }),

  actions: {
    async login(data) {
      this.isLoading = true;
      this.error = null;

      try {
        const response = await axios.post(
          "http://54.198.235.195:8080/api/Auth/login",
          data
        );

        const { token, user } = response.data;

        if (!token) {
          throw new Error("No token received from server.");
        }

        this.token = token;
        this.user = user;
        localStorage.setItem("authToken", token);

        toast.success("Logged in successfully!");
        return true;
      } catch (error) {
        const errors = error.response?.data?.errors;
        const fallbackMessage =
          error.response?.data?.message || "An unexpected error occurred";

        if (errors && typeof errors === "object") {
          for (const [field, messages] of Object.entries(errors)) {
            messages.forEach((msg) => toast.error(`${field}: ${msg}`));
          }
        } else {
          toast.error(fallbackMessage);
        }

        this.error = error;
        return false;
      } finally {
        this.isLoading = false;
      }
    },

    logout() {
      this.user = null;
      this.token = null;
      localStorage.removeItem("authToken");
    },

    async fetchUser() {
      if (!this.token) return;

      try {
        const response = await axios.get("http://54.198.235.195:8080/api/Auth/login", {
          headers: {
            Authorization: `Bearer ${this.token}`,
          },
        });

        this.user = response.data.user;
      } catch (error) {
        console.error("Failed to fetch user:", error);
        this.logout();
      }
    },
  },
});
