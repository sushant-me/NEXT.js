import { createContext, useState, useEffect } from 'react';

// Create a custom React Context with default values for the current user and theme settings
const GlobalState = createContext({});

export const AppContextProvider = ({ children }) => {
  // Initial state: no authenticated user by default; light/dark mode as true (assuming dark is preferred)
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('dark');
  
  // State change handler for the current theme preference. Here we just toggle between 'light' and 'dark'.
  function handleToggle() {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'));
  }

  return (
    <GlobalState.Provider value={{ user, theme, handleToggle }}>
      <AppContextConsumer>
        {(state) => (
          <>
            <header className={`header ${theme === 'light' ? 'reverse-colors' : ''}`}>
              Welcome back! Username: {user && `Username: ${user.username}`} 
              <button onClick={handleToggle}>Switch to {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</button>
            </header>
            {children}
          </>
        )}
      </AppContextConsumer>
    );
  };
};

export const AppContextConsumer = ({ children }) => {
  return (
    <GlobalState.Consumer>
      {(state) => <>{children({ state })}</>}
    </GlobalState.Consumer>
  );
};