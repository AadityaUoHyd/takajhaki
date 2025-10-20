import axios from 'axios';
import { type ChatMessage } from '../types/ChatMessage';

export const getChatHistory = async (matchId: number, page: number = 0, size: number = 20): Promise<ChatMessage[]> => {
  const res = await axios.get(`/chats/${matchId}`, { params: { page, size } });
  return res.data.content;
};