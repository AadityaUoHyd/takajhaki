import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { register, verifyOtp } from '../../api/authApi';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Link } from 'react-router-dom';
const Register: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    dob: '',
  });
  const [otp, setOtp] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const registerMutation = useMutation({
    mutationFn: register,
    onSuccess: () => setShowOtp(true),
    onError: (error) => alert(`Registration failed: ${error.message}`),
  });

  const verifyMutation = useMutation({
    mutationFn: ({ email, otp }: { email: string; otp: string }) => verifyOtp(email, otp),
    onSuccess: (token) => {
      login(token);
      navigate('/');
    },
    onError: (error) => alert(`OTP verification failed: ${error.message}`),
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (new Date().getFullYear() - new Date(formData.dob).getFullYear() < 18) {
      alert('You must be at least 18 years old');
      return;
    }
    registerMutation.mutate(formData);
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    verifyMutation.mutate({ email: formData.email, otp });
  };

  return (
    <div className="container mx-auto p-4">
      <div className="card max-w-md mx-auto">
        <h1 className="text-2xl font-bold mb-4 text-center">Register</h1>
        {!showOtp ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="input"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Email</label>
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
              <label className="block text-sm font-medium">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="input"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Date of Birth</label>
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                className="input"
                required
              />
            </div>
            <button type="submit" className="btn btn-primary w-full">
              Register
            </button>
            <div className="mt-2 text-center">
              <p>Already have an account?</p>
              <Link to="/login" className="text-gray-500 hover:underline hover:text-blue-500">Login</Link>
            </div>
          </form>
        ) : (
          <form onSubmit={handleOtpSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium">Enter OTP</label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="input"
                required
              />
            </div>
            <button type="submit" className="btn btn-primary w-full">
              Verify OTP
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Register;
