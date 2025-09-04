"use client"
import React, { useState, useEffect } from 'react';
import LoginPage from './Login/page';
import PoliceDashboard from './PoliceDashboard/page';
import FamilyDashboard from './FamilyDashboard/page';

// Types inlined here instead of ../lib/data
type UserRole = 'police' | 'family' | null;

interface AuthState {
  isAuthenticated: boolean;
  role: UserRole;
}

// Main App Component that acts as the entry point
const HomePage = () => {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    role: null,
  });
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Toggles dark class on the root HTML element
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode]);

  const handleLogin = (role: Exclude<UserRole, null>) => {
    setAuthState({ isAuthenticated: true, role });
  };

  const handleLogout = () => {
    setAuthState({ isAuthenticated: false, role: null });
  };

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  // If user is not authenticated, show the login page
  if (!authState.isAuthenticated) {
    return (
      <LoginPage
        onLogin={handleLogin}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
      />
    );
  }

  // If authenticated, show the dashboard corresponding to the user's role
  return (
    <div
      className={`min-h-screen ${
        isDarkMode ? 'dark bg-slate-900' : 'bg-gray-100'
      }`}
    >
      {authState.role === 'police' && (
        <PoliceDashboard
          onLogout={handleLogout}
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
        />
      )}
      {authState.role === 'family' && (
        <FamilyDashboard
          onLogout={handleLogout}
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
        />
      )}
    </div>
  );
};

export default HomePage;
