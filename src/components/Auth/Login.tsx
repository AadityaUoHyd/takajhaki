import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { login } from '../../api/authApi';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Link } from 'react-router-dom';
import GoogleLoginButton from './GoogleLoginButton';

const Login: React.FC = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();
  const { login: authLogin } = useAuth();

  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: (token) => {
      authLogin(token);
      navigate('/');
    },
    onError: (error: any) => alert(`Login failed: ${error.message}`),
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate(formData);
  };

  return (
    <div className="container mx-auto p-4 min-h-screen flex items-center justify-center">
      <div className="card max-w-md w-full">
        <h1 className="text-2xl font-bold mb-4 text-center">Login</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="input"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="input"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-full">
            Login
          </button>
        </form>
        <GoogleLoginButton />
        <div className="mt-4 text-center">
          <Link to="/forgot-password" className="text-gray-500 hover:underline hover:text-blue-500">Forgot Password?</Link>
        </div>
        <div className="mt-2 text-center">
          <p>Don't have an account?</p>
          <Link to="/register" className="text-gray-500 hover:underline hover:text-blue-500">Register</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
