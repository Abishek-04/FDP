import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import TopicViewer from './components/TopicViewer';

const App: React.FC = () => {
  // --- Theme State ---
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Check local storage or system preference
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('classory-theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // --- Presentation Mode State ---
  const [isPresentationMode, setIsPresentationMode] = useState(false);

  // Apply Theme Side Effects
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('classory-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('classory-theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);
  const togglePresentationMode = () => setIsPresentationMode(!isPresentationMode);

  return (
    <HashRouter>
      <Layout 
        isDarkMode={isDarkMode} 
        toggleTheme={toggleTheme}
        isPresentationMode={isPresentationMode}
        togglePresentationMode={togglePresentationMode}
      >
        <Routes>
          <Route path="/" element={<Navigate to="/topic/introduction" replace />} />
          <Route 
            path="/topic/:topicId" 
            element={<TopicViewer isPresentationMode={isPresentationMode} />} 
          />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;