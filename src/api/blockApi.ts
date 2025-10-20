import axios from 'axios';

export const blockUser = async (userId: number) => {
  await axios.post(`/blocks/${userId}`);
};