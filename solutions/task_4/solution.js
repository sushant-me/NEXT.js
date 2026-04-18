// pages/404. in your Next. project

import React from 'react';
import { useRouter } from 'next/router';

const CustomErrorPage = () => {
    const router = useRouter();
  
    return (
        <div>
            <h1 className="text-2xl text-red-500 font-bold mx-auto my-8">404 - Page Not Found</h1>
            <p className="mt-4 text-gray-600 text-center">Oops! The page you are looking for cannot be found. Please check the URL and try again.</p>
            {/* Adding a button to navigate back home */}
            <button onClick={() => router.back()} type="button" className="mt-4 mb-5 bg-red-500 text-white py-2 px-4 rounded">Go Home</button>
        end of custom 404 page code here;
    </div>
);

export default CustomErrorPage;