import { getAuth } from "firebase/auth";
import {
  createAskRequest,
  createChatRequest,
  createUploadFileRequest,
} from "../models/models";

export const BASE_URL = "http://127.0.0.1:5000/api";


const baseUrl = import.meta.env.VITE_API_URL;
const loginType = JSON.parse(sessionStorage.getItem("userData"))?.type;
const username = JSON.parse(sessionStorage.getItem("userData"))?.username;
const email = JSON.parse(sessionStorage.getItem("userData"))?.mail;
const userId = JSON.parse(sessionStorage.getItem("userData"))?.userid;
const userToken = JSON.parse(sessionStorage.getItem("userData"))?.access_token;

const handleApiResponse = async (response) => {
  const parsedResponse = await response.json();
  if (!response.ok) {
    throw new Error(parsedResponse.error || "Unknown error occurred");
  }
  return parsedResponse;
};

export const askApi = async ({ question, approach, overrides }) => {
  const requestBody = createAskRequest({ question, approach, overrides });

  const response = await fetch(`${BASE_URL}/ask`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(requestBody),
  });

  return handleApiResponse(response);
};

// export const chatApi = async ({ history, approach, overrides }) => {
//   console.log("chat details", history, approach, overrides);
//   const auth = getAuth();
//   // const user = auth.currentUser;
//   const user = loginType === "login" ? username : auth.currentUser;

//   if (!user) {
//     throw new Error("User is not authenticated");
//   }

//   // const idToken = await user.getIdToken();
//   const idToken = loginType === "login" ? "" : await user.getIdToken();
//   const headers = {
//     "Content-Type": "application/json",
//     Authorization: `Bearer ${idToken}`,
//   };

//   const userInfo = {
//     // uid: user.uid,
//     uid: loginType === "login" ? username : user.uid,
//     displayName: loginType === "login" ? username : user.displayName,
//   };
//   console.log("userInfo", userInfo);
//   // Retrieve chatId from local storage
//   let chatId = localStorage.getItem("chatId");
//   console.log("Chat ID:", chatId); // Logging chatId

//   if (!chatId) {
//     // Call the start new chat function if chatId is not found
//     chatId = startNewChat(); // Generate and store a new chatId
//   }

//   const requestBody = createChatRequest({
//     history,
//     approach,
//     overrides,
//     chatId, // Include chatId in the request body
//   });

//   // Log the request body for debugging
//   console.log("Request Body:", JSON.stringify({ ...requestBody, userInfo }));

//   const response = await fetch(`${baseUrl}api/chat`, {
//     method: "POST",
//     headers: headers,
//     body: JSON.stringify({ ...requestBody, userInfo }), // Sending the full request body
//   });

//   return handleApiResponse(response);
// };
export const chatApi = async ({ history, approach, overrides }) => {
  const auth = getAuth();
  const firebaseUser = auth.currentUser;

  let uid, displayName, idToken;

  if (loginType === "login") {
    if (!username) throw new Error("Username is missing for login type");
    uid = userId;
    displayName = username;
    idToken = "";
  } else if (loginType === "mail") {
    if (!email) throw new Error("Email is missing for mail login type");
    uid = email;
    displayName = email;
    idToken = "";
  } else {
    if (!firebaseUser) throw new Error("User is not authenticated");
    uid = firebaseUser.uid;
    displayName = firebaseUser.displayName || firebaseUser.email || "Unknown";
    idToken = await firebaseUser.getIdToken();
  }


  const storedUserData = sessionStorage.getItem("userData");
  const accessToken = storedUserData
    ? JSON.parse(storedUserData)?.access_token
    : null;

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${idToken || accessToken || ""}`,
  };

  const userInfo = { uid, displayName };

  let chatId = localStorage.getItem("chatId");

  if (!chatId) {
    chatId = startNewChat(); // Generate and store new chatId
  }

  const requestBody = createChatRequest({
    history,
    approach,
    overrides,
    chatId,
  });

  console.log("Request Body:", JSON.stringify({ ...requestBody, userInfo }));

  const response = await fetch(`${baseUrl}api/chat`, {
    method: "POST",
    headers,
    body: JSON.stringify({ ...requestBody, userInfo }),
  });

  return handleApiResponse(response);
};

export const getCitationFilePath = (citation) => {
  return `/api/content/${citation}`;
};

export const uploadApi = async (request) => {
  const uploadRequest = createUploadFileRequest(request.formData);

  const response = await fetch(`${BASE_URL}/upload`, {
    method: "POST",
    body: uploadRequest.formData,
  });

  return handleApiResponse(response);
};

export const getChatHistoryApi = async () => {
  const auth = getAuth();
  const user = auth.currentUser;

  if (!user) {
    throw new Error("User is not authenticated");
  }

  const idToken = await user.getIdToken();

  const headers = {
    Authorization: `Bearer ${idToken}`,
  };

  const userId = user.uid; // Use the authenticated user's ID

  const response = await fetch(`${BASE_URL}/chat/history?userId=${userId}`, {
    method: "GET",
    headers: headers,
  });

  return handleApiResponse(response);
};

export const deleteChatApi = async (chatId) => {
  const auth = getAuth();
  const user = auth.currentUser;

  if (!user) {
    throw new Error("User is not authenticated");
  }

  const idToken = await user.getIdToken();

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${idToken}`,
  };

  const requestBody = {
    chatId,
    userId: user.uid,
  };

  const response = await fetch(`${BASE_URL}/chat/delete`, {
    method: "DELETE",
    headers: headers,
    body: JSON.stringify(requestBody),
  });

  // Clear chatId from local storage after successful deletion
  const result = await handleApiResponse(response);
  localStorage.removeItem("chatId"); // Remove chatId from local storage if deletion is successful

  return result;
};

// New function to start a new chat
export const startNewChat = () => {
  const chatId = `chat_${new Date().getTime()}`; // Generate a unique chat ID
  localStorage.setItem("chatId", chatId); // Store it in local storage
  return chatId; // Return the chat ID if needed
};

// New APIs for the dashboard

export const getActiveUsersApi = async () => {
  const response = await fetch(`${BASE_URL}/active_users`, {
    method: "GET",
  });
  return handleApiResponse(response);
};

export const getUserStatsApi = async () => {
  const response = await fetch(`${BASE_URL}/user_stats`, {
    method: "GET",
  });
  return handleApiResponse(response);
};

export const getAllChatHistoryApi = async () => {
  const response = await fetch(`${BASE_URL}/all_chat_history`, {
    method: "GET",
  });
  return handleApiResponse(response);
};

export const incrementUserMessageUsageApi = async (userId, limitMessages) => {
  const response = await fetch(`${BASE_URL}/message_usage/${userId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ limitMessages }),
  });

  return handleApiResponse(response);
};
