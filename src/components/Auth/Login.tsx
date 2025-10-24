import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { login } from '../../api/authApi';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Link } from 'react-router-dom';
import GoogleLoginButton from './GoogleLoginButton';

const Login: React.FC = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const navigate = useNavigate();
  const { login: authLogin } = useAuth();

  const hideMessage = () => setMessage(null);

  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: async (token: string) => {
      try {
        console.log('Login successful, fetching user data...');
        const success = await authLogin(token);
        if (success) {
          console.log('User data loaded successfully, redirecting...');
          setMessage({ type: 'success', text: 'Login successful! Redirecting...' });
          setTimeout(() => navigate('/', { replace: true }), 1500);
        } else {
          console.error('Failed to load user data after login');
          setMessage({ type: 'error', text: 'Login successful but failed to load user data. Please refresh the page.' });
        }
      } catch (error) {
        console.error('Error during login:', error);
        setMessage({ type: 'error', text: 'An error occurred during login. Please try again.' });
      }
    },
    onError: (error: any) => {
      console.error('Login error:', error);
      setMessage({ type: 'error', text: `Login failed: ${error.response?.data?.message || error.message}` });
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate(formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 flex items-center justify-center py-8 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
          <p className="text-gray-600">Sign in to your account</p>
        </div>

        {message && (
          <div className={`relative p-4 rounded-lg shadow-md ${message.type === 'success' ? 'bg-green-100 border-l-4 border-green-500 text-green-700' : 'bg-red-100 border-l-4 border-red-500 text-red-700'}`}>
            {message.text}
            <button onClick={hideMessage} className="absolute top-2 right-2 text-lg font-bold">&times;</button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 shadow-sm"
              placeholder="Enter your email"
              required
              disabled={loginMutation.isPending}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 shadow-sm"
              placeholder="Enter your password"
              required
              disabled={loginMutation.isPending}
            />
          </div>
          <button 
            type="submit" 
            disabled={loginMutation.isPending}
            className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white font-semibold py-3 rounded-xl shadow-md transition-all duration-200 focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 disabled:cursor-not-allowed"
          >
            {loginMutation.isPending ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">Or continue with</span>
          </div>
        </div>

        <GoogleLoginButton />

        <div className="text-center space-y-2">
          <Link to="/forgot-password" className="text-purple-600 hover:text-purple-800 font-medium text-sm">Forgot Password?</Link>
          <p className="text-sm text-gray-600">
            Don't have an account?{' '}
            <Link to="/register" className="text-purple-600 hover:text-purple-800 font-medium">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;