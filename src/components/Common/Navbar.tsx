import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const Navbar: React.FC = () => {
  const { isLoggedIn, logout } = useAuth();

  return (
    <nav className="bg-blue-500 p-4 text-white flex justify-between">
      <div>
        <Link to="/" className="mr-4">Home</Link>
        {isLoggedIn && (
          <>
            <Link to="/profile" className="mr-4">Profile</Link>
            <Link to="/chats" className="mr-4">Chats</Link>
            <Link to="/matches" className="mr-4">Matches</Link>
          </>
        )}
      </div>
      <div>
        {!isLoggedIn ? (
          <>
            <Link to="/login" className="mr-4">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <button onClick={logout}>Logout</button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;