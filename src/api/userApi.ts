import axios from 'axios';
import {type ProfileUpdateDto, type User } from '../types/User';

export const getCurrentUser = async (): Promise<User> => {
  const res = await axios.get('/users/me');
  return res.data;
};

export const updateProfile = async (data: ProfileUpdateDto): Promise<User> => {
  const res = await axios.put('/users/me', data);
  return res.data;
};

export const uploadProfileImage = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append('file', file);
  const res = await axios.post('/users/images/profile', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
};

export const uploadExtraImage = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append('file', file);
  const res = await axios.post('/users/images/extra', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
};

export const deleteAccount = async () => {
  await axios.delete('/users/me');
};