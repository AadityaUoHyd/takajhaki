import { useState, useEffect } from 'react';
import axios from 'axios';
import { type User } from '../types/User';

// Configure Axios with the backend base URL
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080', // Backend server URL
});

export const useAuth = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      // Fetch user data
      axiosInstance.get('/users/me')
        .then(response => setUser(response.data))
        .catch(() => setIsLoggedIn(false));
    }
  }, []);

  const login = (token: string): Promise<boolean> => {
    return new Promise((resolve) => {
      localStorage.setItem('token', token);
      axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      axiosInstance.get('/users/me')
        .then(response => {
          setUser(response.data);
          setIsLoggedIn(true);
          resolve(true);
        })
        .catch(() => {
          setIsLoggedIn(false);
          resolve(false);
        });
    });
  };

  const logout = async () => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        const tokenParts = token.split('.');
        if (tokenParts.length === 3) {  // Ensure it's a valid JWT
          const payload = JSON.parse(atob(tokenParts[1]));
          if (payload && payload.sub) {
            await axiosInstance.post('/auth/logout', null, { params: { email: payload.sub } });
          }
        }
      }
      localStorage.removeItem('token');
      delete axiosInstance.defaults.headers.common['Authorization'];
      setIsLoggedIn(false);
      setUser(null);
    } catch (error) {
      console.error('Logout failed:', error);
      // Still proceed with local logout even if server logout fails
      localStorage.removeItem('token');
      delete axiosInstance.defaults.headers.common['Authorization'];
      setIsLoggedIn(false);
      setUser(null);
    }
  };

  return { isLoggedIn, login, logout, user };
};