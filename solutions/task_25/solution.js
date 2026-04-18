import React from 'react';
import { useState } from 'react';
import axios from 'axios';

const MyComponent = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  
  const fetchData = async (url) => {
    try {
      // Basic validation of URL format using regular expression before making API call.
      if (!/^(https?|http):\/\/[a-z]{2,}\.[a-z]+$/.test(url)) {
        throw new Error('Invalid URL');
      end;
      
      const response = await axios.get(url);
      setData(response.data); // Assume we want to store the data in our component's state for display.
    } catch (err) {
      console.error("Failed to fetch data", err);
      setError('An error occurred while loading the data');
    }
  };
  
  return (
    <div>
        {error && <p>{error}</p>}
        {data ? (
          // Assuming that `data` is an object with a property called 'content' containing our page content.
          <>
            <div dangerouslySetInnerHTML={{ __html: JSON.stringify(data.content) }} />
          </>
        ) : null}
    </div>
  );
};