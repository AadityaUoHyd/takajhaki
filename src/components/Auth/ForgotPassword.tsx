// src/pages/ForgotPassword.tsx
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/auth/forgot-password`, null, {
        params: { email },
      });
      setMessage('OTP sent to your email.');
      // Navigate to reset-password page after brief delay
      setTimeout(() => {
        navigate('/reset-password', { state: { email } });
      }, 1500);
    } catch (err) {
      setMessage('Failed to send OTP. Please try again.');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow">
      <h2 className="text-xl font-bold mb-4">Forgot Password</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full p-2 border rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button
          type="submit"
          className="w-full bg-purple-600 text-white p-2 rounded hover:bg-purple-700 mb-4"
        >
          Send OTP
        </button>
         Know your password?&nbsp;
        <Link to="/login" className="text-gray-500 hover:underline hover:text-purple-500 justify-center">Login</Link>
        {message && <p className="text-sm text-center text-gray-700 m-2 p-2">{message}</p>}
      </form>
    </div>
  );
};

export default ForgotPassword;
