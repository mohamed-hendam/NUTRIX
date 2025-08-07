<template>
  <div class="chat-layout">
    <div class="sidebar">
      <h2><i class="fa-solid fa-clock-rotate-left"></i> History </h2>
      <button class="new-session-btn" @click="startNewChat">+ New Chat</button>
      <div v-if="store.isLoading">Loading...</div>
      <ul v-else>
        <li
          v-for="session in sessions"
          :key="session.sessionId"
          :class="{ active: store.sessionId === session.sessionId }"
          class="session-card"
          @click="loadSession(session.sessionId)"
        >
          <div>
            Chat on {{ formatDateShort(session.createdAt) }}
            <br />
            <small>{{ formatDate(session.lastActivity) }}</small>
          </div>
          <button
            class="delete-btn"
            @click.stop="confirmDelete(session.sessionId)"
          >
            <i class="fa-solid fa-trash" style="color:black"></i>
          </button>
        </li>
      </ul>
    </div>

    <div class="chat-area">
      <h1>Chat with Coach Bot</h1>

      <div class="chat-history">
        <div
          v-for="(msg, index) in store.chatHistory"
          :key="index"
          :class="['message', msg.role]"
        >
          <div class="message-text">{{ msg.message }}</div>
          <div class="timestamp">{{ formatDate(msg.timestamp) }}</div>
        </div>
      </div>

      <div class="input-area">
        <input
          class="input"
          v-model="inputMessage"
          placeholder="Type a message..."
          @keyup.enter="handleSend"
        />
        <button
          @click="handleSend"
          :disabled="store.isLoading || !inputMessage"
        >
          {{ store.isLoading ? "Sending..." : "Send" }}
        </button>
      </div>

      <div v-if="store.error" class="error"> {{ store.error.message }}</div>
      <div v-if="toastMessage" class="toast"> {{ toastMessage }}</div>
    </div>
  </div>
  
</template>

<script setup>
import { ref, onMounted } from "vue";
import { chatpot } from "../store/chatpot";

const store = chatpot();
const sessions = ref([]);
const inputMessage = ref("");
const toastMessage = ref("");

const formatDate = (t) => {
  if (!t) return "";
  return new Date(t).toLocaleString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatDateShort = (t) => {
  if (!t) return "";
  return new Date(t).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const fetchSessions = async () => {
  try {
    const res = await store.fetchAllSessions();
    sessions.value = res;
  } catch (err) {
    store.error = err;
  }
};

const loadSession = async (sessionId) => {
  await store.loadSessionMessages(sessionId);
};

const confirmDelete = async (sessionId) => {
  if (confirm("Are you sure you want to delete this session?")) {
    const success = await store.deleteSession(sessionId);
    if (success) {
      sessions.value = sessions.value.filter((s) => s.sessionId !== sessionId);
      toastMessage.value = "Session deleted successfully";
      setTimeout(() => (toastMessage.value = ""), 3000);
    }
  }
};

const handleSend = async () => {
  if (!inputMessage.value) return;
  const isFirst = store.chatHistory.length === 1;
  const sent = await store.sendMessageStreamThenRefresh(
    inputMessage.value,
    isFirst
  );
  if (sent) inputMessage.value = "";
};

const startNewChat = async () => {
  await store.startSession();
  await fetchSessions();
};

onMounted(async () => {
  await store.startSession();
  await fetchSessions();
});
</script>

<style scoped lang="scss">
.chat-layout {
  display: flex;
  height: 100vh;
  font-family: Arial, sans-serif;

  .sidebar {
    width: 300px;
    background: #f9f9f9;
    border-right: 1px solid #ccc;
    padding: 20px;
    overflow-y: auto;

    h2 {
      color: #2f4861;
      margin-bottom: 10px;
    }

    .new-session-btn {
      display: block;
      width: 100%;
      margin-bottom: 20px;
      padding: 10px;
      background-color: #2f4861;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
    }

    ul {
      list-style: none;
      padding: 0;

      .session-card {
        padding: 10px;
        margin-bottom: 10px;
        border-radius: 6px;
        background: #eaeaea;
        display: flex;
        justify-content: space-between;
        align-items: center;
        cursor: pointer;
        transition: background 0.2s;

        &:hover {
          background-color: #dbe4ea;
        }

        &.active {
          background-color: #2f4861;
          color: white;
        }

        .delete-btn {
          background: transparent;
          border: none;
          color: red;
          font-size: 16px;
          cursor: pointer;
        }
      }
    }
  }

  .chat-area {
    flex: 1;
    padding: 20px;

    h1 {
      color: #2f4861;
      text-align: center;
      margin-bottom: 20px;
    }

    .chat-history {
      max-height: 70vh;
      overflow-y: auto;
      margin-bottom: 20px;

      .message {
        padding: 10px;
        border-radius: 6px;
        margin-bottom: 10px;
        max-width: 80%;
        word-wrap: break-word;
        position: relative;

        .timestamp {
          font-size: 12px;
          color: #888;
          margin-top: 4px;
          text-align: right;
        }
      }

      .user {
        background-color: #2f4861;
        color: white;
        text-align: right;
        margin-left: auto;
      }

      .bot {
        background-color: #f0f0f0;
        text-align: left;
        margin-right: auto;
      }
    }

    .input-area {
      display: flex;
      gap: 10px;

      .input {
        flex: 1;
        padding: 12px;
        border: 1px solid #ccc;
        border-radius: 6px;
      }

      button {
        padding: 12px 20px;
        background-color: #2f4861;
        color: white;
        border: none;
        border-radius: 6px;
        cursor: pointer;

        &:disabled {
          background-color: #999;
          cursor: not-allowed;
        }
      }
    }

    .error {
      color: red;
      margin-top: 10px;
    }

    .toast {
      background-color: #d4edda;
      color: #155724;
      padding: 10px;
      margin-top: 10px;
      border-radius: 5px;
    }
  }
}

@media (max-width: 990px) {
  .chat-layout {
    .sidebar {
      display: none;
    }
  }
}
</style>
