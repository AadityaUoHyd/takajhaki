import React from 'react';

const GoogleLoginButton: React.FC = () => {
  const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?response_type=code&client_id=${
    import.meta.env.VITE_GOOGLE_CLIENT_ID
  }&scope=openid%20profile%20email&redirect_uri=${
    import.meta.env.VITE_GOOGLE_REDIRECT_URI
  }&state=${encodeURIComponent(Math.random().toString(36).substring(2))}&nonce=${encodeURIComponent(
    Math.random().toString(36).substring(2)
  )}`;

  const handleGoogleLogin = () => {
    window.location.href = googleAuthUrl; // Redirect to Google OAuth
  };

  return (
    <button
      onClick={handleGoogleLogin}
      className="btn bg-purple-600 text-white hover:bg-purple-800 w-full mt-4 flex items-center justify-center gap-2"
    >
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-1.02.68-2.31 1.08-3.71 1.08-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C4.01 20.07 7.68 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.68 1 4.01 3.93 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
      </svg>
      Sign in with Google
    </button>
  );
};

export default GoogleLoginButton;
