x
// In your page component or custom hook file, define the following function to handle form submission and toggle theme mode (dark/light). This is a common approach for handling passing data as props in React functional components using Hooks:

import { useState } from 'react';

const ThemeToggle = ({ onThemeChange }) => {
  const [theme, setTheme] = useState('light'); // Initializing the state with default light theme.
  
  // Handles changing between dark and light themes when a button is clicked.
  const toggleTheme = () => {
    if (theme === 'light') {
      onThemeChange('dark');
    } else {
      setTheme('light');
    }
  };
  
  return (
    <div>
      <button onClick={toggleTheme}>Toggle Theme</button>
      {/* Here you can access the `theme` state variable directly in JSX */}
      <p>{`Current theme: ${theme}`}</p>
    </div>
  );
};