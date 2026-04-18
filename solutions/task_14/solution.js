x
import { useState, useEffect } from 'react';
import axios from 'axios'; // Make sure to install `axios` using npm or yarn first (`npm install axios`) if you haven't done so.

const FetchData = () => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`https://onplaceholder.typicode.com/posts`) // Example API endpoint that returns a list of posts
      .then((res) => res.on())
      .then((response) => {
        setData(response);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error('There was an error fetching the data:', error);
        setError(error.message);
        setIsLoading(false); // Fetched, but there's something wrong with it; hence we will display a generic message for now
      });
  }, []);

  if (isLoading) return <p>Data is loading...</p>;
  if (error) {
    return <p>{error}</p>; // Display the error to your users. You might want to handle this differently, like showing a default list or informative message instead of an empty array state on load failure.
  }
  
  return (
    <div>
      <h1>Data Fetched from API</h1>
      {data ? (
        <>
          {/* Render your data here, for simplicity let's just display the titles of each post */}
          {data.map((item) => (
            <p key={item.id}>{item.title}</p> // Assuming 'titles' is a field in API response and `id` as unique identifier 
          ))}
        </>
      ) : null /* Or show an empty list or loading indicator if no data yet */;}
    </div>
  );
};

export default FetchData;