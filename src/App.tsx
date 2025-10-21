import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useAuth } from './hooks/useAuth';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Chats from './pages/Chats';
import Matches from './pages/Matches';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import { User2 } from 'lucide-react';
import { AuthProvider } from './context/AuthContext'; // Adjust path as needed
import ForgotPassword from './components/Auth/ForgotPassword';
import ResetPassword from './components/Auth/ResetPassword';

const queryClient = new QueryClient();

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? <>{children}</> : <Navigate to="/login" />;
};

const Navbar: React.FC = () => {
  const { isLoggedIn, logout, user } = useAuth();
  if (!isLoggedIn) return null;

  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <div className="flex gap-4 items-center">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/profile" className="hover:underline">Profile</Link>
        <Link to="/chats" className="hover:underline">Chats</Link>
        <Link to="/matches" className="hover:underline">Matches</Link>
      </div>
      <div className="flex items-center gap-4">
        {user?.profileImageUrl ? (
          <img src={user.profileImageUrl} alt="Profile" className="w-8 h-8 rounded-full" />
        ) : (
          <User2 className="w-8 h-8 text-white" />
        )}
        <button onClick={logout} className="btn btn-danger">Logout</button>
      </div>
    </nav>
  );
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/chats" element={<ProtectedRoute><Chats /></ProtectedRoute>} />
          <Route path="/matches" element={<ProtectedRoute><Matches /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
