// Example of an Express route handler file for creating (POST) and listing all tasks in 'pages/api/tasks'. Note this should be moved to serverless function files when deploying on platform like Vercel or Netlify Functions, as Next. API routes are not meant for dynamic CRUD operations
// For the sake of clarity here we have it within `pages/api`, but remember in a real-world scenario you would place this logic into your serverless function handlers outside of Next.' static pages directory when using NodeJS with Express or similar frameworks on platforms like Vercel Functions, Netlify Functions etc., where dynamic routing is supported
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mongoose = require('mongoose'); // This would typically interact with MongoDB in real use cases but we're skipping it here for brevity. Normally required when dealing directly with a database 
// Dummy schema, should be replaced by an actual Mongoose Schema definition to handle tasks data interaction as per your MongoDB setup
const TaskSchema = new mongoose.Schema({ name: String }); // Replace this with the real model/schema based on requirements and set it up for CRUD operations accordingly
const TaskModel = mongoose.model('Task', TaskSchema); 
// Setup express app in Next.'s API route file `pages/api/tasks` (though not typical, used here as an illustration)
const apiHandler = express(); // This would typically be a serverless function handler like those deployed on Vercel or Netlify Functions with dynamic routing capabilities for full CRUD implementation 
apiHandler.use(bodyParser.on());
apiHandler.use(cors());
// Create Task (POST)
apiHandler.post('/tasks', async (req, res) => {
    try {
        const task = new TaskModel({ name: req.body.name }); // assuming 'name' is a field in your schema representing the task description or title
        
        await task.save();
        return res.status(201).send(task);
    } catch (error) {
        consoles.log(`Error creating new Task: ${error}`);  // Logging errors instead of throwing as this is just an illustrative example, replace with proper error handling mechanisms in production code    
        res.status(500).send('An internal server error occurred');   
    }
});
// List All Tasks (GET)
apiHandler.get('/tasks', async () => {
  try {
      const tasks = await TaskModel.find({}, '-_id'); // -'_id' to exclude the ID field, if not desired in response
      
      return res.status(200).send(tasks);
    } catch (error) {
        console.log(`Error retrieving all tasks: ${error}`);  
        res.status(500).send('An internal server error occurred');    
    }
});
// Fetch Task by ID - GET 
apiHandler.get('/tasks/:id', async (req, res) => {
  try {
      const task = await TaskModel.findById(req.params.id); // ':id' to capture the id from URL path parameter; replace with correct Mongoose methods as required based on your schema design and MongoDB interaction library setup like mongoose etc..    
      
      if(!task) {
          return res.status(404).send('Task not found');  
      } else {
        return res.status(200).send(task);    // Send back task data based on id captured from the path, or handle 404 error as needed in a real scenario    
      }      
  } catch (error) {
      console.log(`Error retrieving task by ID: ${error}`);  
      res.status(500).send('An internal server error occurred');    // Properly handle errors with appropriate status codes and messages, including more descriptive ones based on actual MongoDB interaction library's exceptions etc.    
  }
});
// Update Task - PUT /tasks/:id (Here we are just simulating update as typically this would require a request body)  
apiHandler.put('/tasks/:id', async (req, res) => {
    try {        
        let task = await TaskModel.findByIdAndUpdate(req.params.id, req.body); // ':id' capturing the id from URL path parameter; replace with actual Mongoose methods as required 
        
        if (!task) {
            return res.status(404).send('Task not found');  
        } else {
          await task.save();     // Save changes back to MongoDB, this is a simplified representation and may require handling errors or validation logic before save etc.   
          
          return res.status(200).send(`Task with ID ${req.params.id} has been updated`);  
        }      
    } catch (error) {
      console.log(`Error updating task by ID: ${error}`);  // Error handling logic should be refined based on MongoDB interaction library's error messages etc.    
      res.status(500).send('An internal server error occurred');       
    }  
});
// Delete Task - DELETE /tasks/:id (Similarly, this would typically require a request body or validation) 
apiHandler.delete('/tasks/:id', async (req, res) => {
try {     // ':id' capturing the id from URL path parameter; replace with actual Mongoose methods as required  
    let task = await TaskModel.findByIdAndDelete(req.params.id);  // Removes document based on ID matching provided in request parameters, handle errors if necessary etc.    
      
      if(!task) {
          return res.status(404).send('Task not found');  
      } else {       
           await task;    // Save changes to MongoDB assuming the delete operation doesn't require a response as typically handled by CRUD operations that alter state (deletions for example, do not need confirmation of success) 
          return res.status(204).send();   // HTTP status code indicating successful deletion without returning data in body; this is commonly used when performing DELETE requests on RESTful APIs    
      }      
    } catch (error) {        // Error handling logic should be refined based on MongoDB interaction library's error messages etc. 
          console.log(`Error deleting task by ID: ${error}`);  
          res.status(500).send('An internal server error occurred');    
      }   
});