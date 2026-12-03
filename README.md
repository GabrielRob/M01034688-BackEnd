### After School Lessons - Back-End (Express.js) ###

REST API built with Node.js, Express.js and the native MongoDB driver. Data stored in MongoDB Atlas, hosted on Render.

Live API: https://m01034688-backend.onrender.com/lessons

# Routes  
 Method  Route  Description 

 GET  /lessons  Returns all lessons 
 POST  /orders  Saves a new order 
 PUT  /lessons/:id  Updates any attribute of a lesson 
 GET  /search?q=  Searches subject, location, price and spaces 
 GET  /enrolment/:lessonid  Number of spaces purchased for a lesson 
 GET  /images/:file  Returns a lesson image, or an error if not found 

## Middleware
- Logger - prints every request to the console
- CORS - allows the front-end to call the API
- Static images - serves files from /images with a 404 message if missing

Front-end: https://github.com/GabrielRob/M01034688-FrontEnd