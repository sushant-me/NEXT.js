import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import Head from 'next/head';
import Image from 'next/image'

const MyPage = ({ imageUrl }) => {
 const [isLoaded, setIsLoaded] = useState(false); // Add a state to track loading status
 let onError; 
 if (!process.env.NEXT_RENDER === "production"){
   console.log("debug only: this will be executed in the development environment");
 } else {
    onError = () => {};
 }
 return (
   <div>
     <Head>
       <title>{imageUrl || 'Untitled Image'}</title> // Use props to set dynamic title for images without specific filenames. 
       ...
       <Image 
         src={imageUrl}     
         alt="Description of the image"       
         onError={onError} // Set error handler if no environment variable is detected in production
         loading='lazy'                         
         placeholder='blur'               
         layout='fill'              
         objectFit='cover'          
         sizes='100vw 80vh'           
         onLoad={() => setIsLoaded(true)} // Set state to true when the image is loaded successfully. Update this code accordingly in case you want more robust error handling logic.         
       />                    
   </div>   
 );
};

MyPage.propTypes = { 
  imageUrl: PropTypes.string.isRequired, // Make sure to pass an URL string as prop for the `imageUrl`.
};
export default MyPage;