// src/App.jsx
import { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ExamScreen from './pages/ExamScreen';

export default function App() {
  const { user } = useAuth();
  
  // Theme state: 'light' or 'dark'
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('bt_portal_theme') || 'light';
  });

  // Page navigation states
  const [currentScreen, setCurrentScreen] = useState('dashboard');
  const [selectedSubject, setSelectedSubject] = useState(null);

  // Sync theme changes with the DOM
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('bt_portal_theme', theme);
  }, [theme]);

  const startExam = (subject) => {
    setSelectedSubject(subject);
    setCurrentScreen('exam');
  };

  const returnToDashboard = () => {
    setSelectedSubject(null);
    setCurrentScreen('dashboard');
  };

  const toggleTheme = (selectedTheme) => {
    setTheme(selectedTheme);
  };

  // If there's no logged-in user, show the landing page
  if (!user) {
    return <Login />;
  }

  // If user is logged in, show the active screen
  if (currentScreen === 'exam') {
    return (
      <div className={theme === 'dark' ? 'dark' : ''}>
        <ExamScreen subject={selectedSubject} onBackToDashboard={returnToDashboard} />
      </div>
    );
  }

  return (
    <Dashboard 
      onStartExam={startExam} 
      currentTheme={theme} 
      onThemeChange={toggleTheme} 
    />
  );
}