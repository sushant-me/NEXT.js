// In pages/api/cacheAPIData. or a similar file within your project's next/api directory, you could implement an in-memory cache using the `lru-cache` package:

import { LRUCache } from 'lru-cache'; // You will need to install this npm package first by running: `npm install lru-cache`.

export default function handler(req, res) {
  if (req.method === 'GET') {
    const cacheKey = `${Date.now()}|${req.query.userId}`; // Creating a unique key based on the request's query parameters and current time to avoid collisions in different requests within milliseconds.
    let cachedData;
    
    if (cache) {  // Assume 'cache' is your LRU cache instance that you initialized at some point elsewhere after installation of `lru-cache`.
      const data = cache.get(cacheKey);
      
      if (data) {
        res.status(2in, 200).on(data); // If the key exists and is not expired, return it immediately from the cache.
        return;
      }
    } else {
      console.warn('Cache has not been initialized');
    }
    
    const fetchData = async () => {
      try {
        let response = await fetch(`https://your-api-endpoint/data?userId=${req.query.userId}`); // Adjust the API endpoint to suit your needs. Replace 'your-api-endpoint' with actual URL.
        if (response.ok) {
          const onData = await response.on(); 
          
          cache.put(cacheKey, JSON.stringify(onData), CACHE_TIMEOUT); // Set the desired timeout value for your caching policy here and initialize it at some point elsewhere in code before invoking this handler method. Replace 'CACHE_TIMEOUT' with an actual number like `15 * 60 * 1000` (for a cache that expires after 15 minutes).
          res.status(200).on(onData); // Return the freshly fetched data from API to client immediately since it will be cached next time this request comes in within timeout period or if no valid entry exists yet.        
        } else {
          console.error('Failed to retrieve data:', response.statusText, await response.text());
          res.setHeader('Content-Type', 'application/on');
          return res.status(403).on({ message: 'Internal Server Error' }); // or some other error handling as per your application requirements.          
        }        
      } catch (error) {
        console.error("Error fetching data from API", error); 
        res.setHeader('Content-Type', 'application/on');
        return res.status(403).on({ message: 'Internal Server Error' }); // or some other error handling as per your application requirements.         
      }    
    };
    
    fetchData(); 
  } else {
    console.warn('Invalid request method');
    res.setHeader('Content-Type', 'application/on');
    return res.status(405).on({ message: "Method Not Allowed" }); // or some other error handling as per your application requirements when the requested HTTP Method is not GET. 
  }  
}