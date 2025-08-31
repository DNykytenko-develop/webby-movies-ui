import React, { useState } from 'react'
import Login from './Login'
import Register from './Register'

const UserAuth: React.FC = () => {
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  const switchToRegister = () => setAuthMode('register');
  const switchToLogin = () => setAuthMode('login');

  return (
    <div className="w-full max-w-md mx-auto">
      {authMode === 'login' ? (
        <Login 
          onSwitchToRegister={switchToRegister}
        />
      ) : (
        <Register 
          onSwitchToLogin={switchToLogin}
        />
      )}
    </div>
  );
};

export default UserAuth;