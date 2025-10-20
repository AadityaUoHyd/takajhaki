import axios from 'axios';
import { type User } from '../types/User';

interface FilterParams {
  minAge?: string;
  maxAge?: string;
  gender?: string;
  language?: string;
  education?: string;
  job?: string;
  college?: string;
  onlineNow?: boolean;
}

export const getPotentialMatches = async (
  page: number = 0,
  size: number = 5,
  filters: FilterParams = {}
): Promise<User[]> => {
  try {
    const res = await axios.get('/matches', { params: { page, size, ...filters } });
    return res.data.content || []; // Ensure non-undefined return
  } catch (error) {
    console.error('Error fetching matches:', error);
    return []; // Return empty array on error
  }
};

export const likeUser = async (targetId: number, liked: boolean) => {
  try {
    await axios.post(`/matches/likes/${targetId}`, null, { params: { liked } });
  } catch (error) {
    console.error('Error liking user:', error);
    throw error;
  }
};

export const getLikedUsers = async (): Promise<User[]> => {
  try {
    const res = await axios.get('/matches/liked');
    return res.data || [];
  } catch (error) {
    console.error('Error fetching liked users:', error);
    return [];
  }
};

export const getPassedUsers = async (): Promise<User[]> => {
  try {
    const res = await axios.get('/matches/passed');
    return res.data || [];
  } catch (error) {
    console.error('Error fetching passed users:', error);
    return [];
  }
};