import React, { useState } from 'react';
import './App.css';

// Get saved theme before component renders
const getInitialTheme = () => {
  const saved = localStorage.getItem('student-theme');
  return saved ? saved : 'light';
};

function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  // Apply theme to body immediately
  document.body.className = theme;

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('student-theme', newTheme);
    document.body.className = newTheme;
  };

  return (
    <div className="App">
      <h1>{theme === 'light' ? 'Light Mode' : 'Dark Mode'}</h1>
      <button onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Theme
      </button>
    </div>
  );
}

export default App;