import axios from 'axios';

interface RegisterDto {
  fullName: string;
  email: string;
  password: string;
  dob: string;
}

interface LoginDto {
  email: string;
  password: string;
}

export const register = async (data: RegisterDto): Promise<string> => {
  try {
    const response = await axios.post('/auth/register', data);
    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data || 'Registration failed');
  }
};

export const verifyOtp = async (email: string, otp: string): Promise<string> => {
  try {
    const response = await axios.post('/auth/verify-otp', null, { params: { email, otp } });
    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data || 'OTP verification failed');
  }
};

export const login = async (data: LoginDto): Promise<string> => {
  try {
    const response = await axios.post('/auth/login', data);
    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data || 'Login failed');
  }
};

export const forgotPassword = async (email: string): Promise<string> => {
  try {
    const response = await axios.post('/auth/forgot-password', null, { params: { email } });
    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data || 'Forgot password failed');
  }
};

export const resetPassword = async (email: string, otp: string, newPassword: string): Promise<string> => {
  try {
    const response = await axios.post('/auth/reset-password', null, { params: { email, otp, newPassword } });
    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data || 'Password reset failed');
  }
};
