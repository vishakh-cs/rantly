// /src/models/storeModel.js
import { createStore, action } from 'easy-peasy';

const storeModel = {
  user: null,
  setUser: action((state, user) => {
    state.user = user;
  }),
  
  chatHistory: [],
  addMessageToChatHistory: action((state, { chatId, message }) => {
    const chat = state.chatHistory.find(c => c.chatId === chatId);
    if (chat) {
      chat.messages.push(message);
    } else {
      state.chatHistory.push({ chatId, messages: [message] });
    }
  }),
  getChatHistory: (state, chatId) => {
    const chat = state.chatHistory.find(c => c.chatId === chatId);
    return chat ? chat.messages : [];
  },
  resetChatHistory: action((state, chatId) => {
    state.chatHistory = state.chatHistory.filter(chat => chat.chatId !== chatId);
  }),
};

// Create the store using the model
const store = createStore(storeModel);

export default store;
