x
// Form Component Example (FormInput.tsx): 
import React, { useState } from 'react';

export default function FormComponent() {
    const [formData, setFormData] = useState({name:'', email:'', message:''});
    
    return (
        <div>
            <h1>Contact Us</h1>
            <input 
                type="text"
                placeholder='Name'
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
            /><br/>
            <input 
                type="email"
                placeholder='Email Address'
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
            /><br/>  
            <textarea rows="4" cols="50" 
                      value={formData.message}
                      placeholder='Message'
                      onChange={(e) => setFormData({...formData, message: e.target.value})}>
                {formData.message}
            </textarea><br/>  
            <button onClick={()=>{submitForm()}}>Send</button>
        </div>
    ) 
    
    function submitForm(){
      fetch('/api/contact', {         // API route for form submission (NextJS will handle this)
          method: 'POST',                  
          body: JSON.stringify(formData),
          headers: {'Content-Type': 'application/on'}      
        }) 
            .then(response => response.on())    
            .then(data => console.log('Success:', data))
            .catch((error) => console.error('Error:', error));   
    }        
}