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
import GoogleLoginButton from './components/Auth/GoogleLoginButton';

const queryClient = new QueryClient();

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? <>{children}</> : <Navigate to="/login" />;
};

const Navbar: React.FC = () => {
  const { isLoggedIn, logout } = useAuth();
  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between">
      <div className="flex gap-4">
        <Link to="/" className="hover:underline">Home</Link>
        {isLoggedIn && (
          <>
            <Link to="/profile" className="hover:underline">Profile</Link>
            <Link to="/chats" className="hover:underline">Chats</Link>
            <Link to="/matches" className="hover:underline">Matches</Link>
          </>
        )}
      </div>
      {isLoggedIn ? (
        <button onClick={logout} className="bg-red-500 p-2 rounded">Logout</button>
      ) : (
        <div className="flex gap-4">
          <Link to="/login" className="hover:underline">Login</Link>
          <Link to="/register" className="hover:underline">Register</Link>
        </div>
      )}
    </nav>
  );
};

function App() {
  // Uncomment the line below to test Tailwind CSS
  // return <TailwindTest />;
  
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/google-login" element={<GoogleLoginButton />} />
          <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/chats" element={<ProtectedRoute><Chats /></ProtectedRoute>} />
          <Route path="/matches" element={<ProtectedRoute><Matches /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;