import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageSquare, User, Home } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40">
      <div className="max-w-md mx-auto px-4 py-2 flex justify-around items-center">
        <Link 
          to="/" 
          className="flex flex-col items-center text-gray-600 hover:text-primary transition-colors p-2"
        >
          <Home className="h-6 w-6" />
          <span className="text-xs mt-1">Home</span>
        </Link>
        
        <Link 
          to="/matches" 
          className="flex flex-col items-center text-gray-600 hover:text-primary transition-colors p-2"
        >
          <Heart className="h-6 w-6" />
          <span className="text-xs mt-1">Matches</span>
        </Link>
        
        <div className="relative -mt-8">
          <Link 
            to="/chats" 
            className="flex items-center justify-center bg-primary text-white rounded-full w-16 h-16 shadow-lg hover:bg-primary/90 transition-colors"
          >
            <MessageSquare className="h-7 w-7" />
          </Link>
        </div>
        
        <Link 
          to="/profile" 
          className="flex flex-col items-center text-gray-600 hover:text-primary transition-colors p-2"
        >
          <User className="h-6 w-6" />
          <span className="text-xs mt-1">Profile</span>
        </Link>
        
        <Link 
          to="/settings" 
          className="flex flex-col items-center text-gray-600 hover:text-primary transition-colors p-2"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            className="h-6 w-6"
          >
            <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          <span className="text-xs mt-1">Settings</span>
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
