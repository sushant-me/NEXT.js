import React from 'react';
import { navigate } from 'next/navigation';

function App() {
  const handleClick = () => {
    navigate('/about');
  };
  
  return (
    <div>
      <h1>Welcome to my website</h1>
      <button onClick={handleClick}>Go to About Page</button>
    end of document.