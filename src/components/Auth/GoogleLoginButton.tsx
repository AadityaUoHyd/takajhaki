import React from 'react';

const GoogleLoginButton: React.FC = () => {
  const handleGoogleLogin = () => {
    window.location.href = '/oauth2/authorization/google'; // Backend handles
  };

  return (
    <button onClick={handleGoogleLogin} className="bg-red-500 text-white p-2">Login with Google</button>
  );
};

export default GoogleLoginButton;