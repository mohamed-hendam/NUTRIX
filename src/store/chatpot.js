import { defineStore } from "pinia";
import axios from "axios";

export const chatpot = defineStore("chatpot", {
  state: () => ({
    user: null,
    token: localStorage.getItem("authToken") || null,
    isLoading: false,
    error: null,
    sessionId: null,
    chatHistory: [],
  }),

  actions: {
    async startSession() {
      this.sessionId = "temp_" + Date.now();
      this.chatHistory = [
        {
          role: "bot",
          message:
            "👋 Welcome to Nutrix! I'm your AI assistant. To provide you with the best personalized guidance, I'd like to know: **Are you looking for a Nutrition Coach or a Fitness Coach?**\n\nPlease type either **'Nutrition Coach'** or **'Fitness Coach'** to get started!",
          timestamp: new Date().toISOString(),
        },
      ];
    },

    async sendMessageStreamThenRefresh(message, isFirstContact = false) {
      this.isLoading = true;
      this.error = null;
      try {
        this.chatHistory.push({
          role: "user",
          message,
          timestamp: new Date().toISOString(),
        });

        await axios.post(
          "http://54.198.235.195:8080/api/Chat/message/stream",
          {
            message,
            sessionId: this.sessionId,
            isFirstContact,
          },
          {
            headers: {
              Authorization: `Bearer ${this.token}`,
              "Content-Type": "application/json",
            },
          }
        );


        await this.loadSessionMessages(this.sessionId);
        return true;
      } catch (err) {
        this.error = err;
        return false;
      } finally {
        this.isLoading = false;
      }
    },

    async fetchAllSessions() {
      const res = await axios.get("http://54.198.235.195:8080/api/Chat/sessions", {
        headers: {
          Authorization: `Bearer ${this.token}`,
        },
      });
      return res.data;
    },

    async loadSessionMessages(sessionId) {
      try {
        this.sessionId = sessionId;
        const res = await axios.get(
          `http://54.198.235.195:8080/api/Chat/session?sessionId=${sessionId}`,
          {
            headers: {
              Authorization: `Bearer ${this.token}`,
            },
          }
        );

        const messages = res.data.messages
          .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
          .map((m) => ({
            role: m.role === "user" ? "user" : "bot",
            message: m.content,
            timestamp: m.timestamp,
          }));

        this.chatHistory = messages;
      } catch (err) {
        this.error = err;
      }
    },

    async deleteSession(sessionId) {
      try {
        await axios.delete(
          `http://54.198.235.195:8080/api/Chat/session/${sessionId}`,
          {
            headers: {
              Authorization: `Bearer ${this.token}`,
            },
          }
        );
        return true;
      } catch (err) {
        this.error = err;
        return false;
      }
    },
  },
});
