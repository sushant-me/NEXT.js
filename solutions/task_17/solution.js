typescript
// pages/api/users/route.ts
import type { InferableContext } from "next.";
import * as jwt from 'onwebtoken';

export const config = {}; // This file is required for all serverless functions in NextJS v13 and below to run on the cloud without any changes. The implementation of this object depends on your application's configuration, but it can be an empty or with custom headers if needed (e.g., CORS).

export default async function handler(req: Request, res: Response) {
  const decodedToken = req.headers["x-access-token"] || "";
  
  try {
    // Verify the access token provided in Authorization header and get user info if valid
    let payload;
    
    console.log('Decoding JWT Token');
    jwt.verify(decodedToken, process.env.ACCESS_TOKEN_SECRET!);
    
    // Fetch the current authenticated user's details from database (or your chosen data source) using their ID extracted from token payload 
    const authUser = await getAuthenticatedUser(decodedToken as string, res.req().headers['x-access-token']);
    
    console.log('Fetching User Data'); // Replace with the actual user fetch logic here...
    
    return new Response(`You are logged in!`, { 
      status: 'ok', 
    });
   } catch (error) {
        throw new Error(JSON.stringify({ error_message: "Unauthorized"})); // Handle errors accordingly, e.g., by redirecting to login page or returning an appropriate response code and message if the token is not validated successfully
    }}