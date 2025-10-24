import React, { useRef, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { User2, Bell, ChevronUp } from 'lucide-react';

// Hook to handle clicks outside an element
const useClickOutside = (ref: React.RefObject<HTMLElement>, callback: () => void) => {
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        callback();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [ref, callback]);
};

const Navbar: React.FC = () => {
  const { isLoggedIn, logout, user } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useClickOutside(dropdownRef, () => setIsDropdownOpen(false));

  const handleLogout = () => {
    logout();
    navigate('/login');
  };


  return (
    <nav className="bg-gray-800 text-white p-2 sm:p-4 flex flex-col sm:flex-row justify-between items-center sticky top-0 z-50 gap-2 sm:gap-0">
      <div className="flex flex-wrap gap-2 sm:gap-4 items-center w-full sm:w-auto">
        <Link to="/" className="text-sm sm:text-base hover:bg-gray-700 px-2 sm:px-3 py-1 sm:py-2 rounded-md">Home</Link>
        {isLoggedIn && (
          <>
            <Link to="/profile" className="text-sm sm:text-base hover:bg-gray-700 px-2 sm:px-3 py-1 sm:py-2 rounded-md">Profile</Link>
            <Link to="/chats" className="text-sm sm:text-base hover:bg-gray-700 px-2 sm:px-3 py-1 sm:py-2 rounded-md">Chats</Link>
            <Link to="/matches" className="text-sm sm:text-base hover:bg-gray-700 px-2 sm:px-3 py-1 sm:py-2 rounded-md">Matches</Link>
          </>
        )}
      </div>
      <div className="flex items-center gap-2 sm:gap-4 w-full sm:w-auto justify-center sm:justify-start">
        {isLoggedIn && (
          <button className="p-1 sm:p-2 hover:bg-gray-700 rounded-full relative flex-shrink-0">
            <Bell className="w-5 h-5 sm:w-6 sm:h-6" />
            <span className="absolute top-0 right-0 h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-red-500"></span>
          </button>
        )}
        
        {isLoggedIn ? (
          <div className="relative flex-1 sm:flex-none" ref={dropdownRef}>
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 hover:bg-gray-700 px-2 sm:px-3 py-1 rounded-full w-full sm:w-auto justify-center sm:justify-start"
            >
              {user?.profileImageUrl ? (
                <img 
                  src={user.profileImageUrl} 
                  alt="Profile" 
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover flex-shrink-0"
                />
              ) : (
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-600 flex items-center justify-center flex-shrink-0">
                  <User2 className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
              )}
              <span className="hidden md:inline truncate max-w-32 sm:max-w-none">{user?.fullName?.split(' ')[0] || user?.email?.split('@')[0] || 'Profile'}</span>
              <ChevronUp className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isDropdownOpen && (
              <div className="absolute right-0 mt-1 sm:mt-2 w-48 sm:w-48 bg-white rounded-md shadow-lg py-1 z-10 border border-gray-200 max-w-full">
                <Link 
                  to="/profile" 
                  className="block px-3 sm:px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  Your Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="hover:bg-red-500 hover:text-white text-red-500 block w-full text-left px-3 sm:px-4 py-2 text-sm"
                >
                  Sign out
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="flex gap-2 w-full sm:w-auto justify-center sm:justify-start">
            <Link 
              to="/login" 
              className="px-2 sm:px-3 py-1 rounded-md hover:bg-gray-700 text-sm sm:text-base flex-1 sm:flex-none text-center sm:text-left"
            >
              Log in
            </Link>
            <Link 
              to="/register" 
              className="px-2 sm:px-3 py-1 bg-blue-600 rounded-md hover:bg-blue-700 text-sm sm:text-base flex-1 sm:flex-none text-center sm:text-left"
            >
              Sign up
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;