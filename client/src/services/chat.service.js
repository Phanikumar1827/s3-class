import { api } from "./api.js";

export const sendMessage = async (message) => {
  const res = await api.post("/chat/message", { message });
  if (typeof res.data?.message !== "string" || !res.data.message.trim()) {
    throw new Error("The chatbot returned an empty response.");
  }
  return res.data;
};
