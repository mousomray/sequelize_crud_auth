const express = require('express'); // Import For Express
const dotenv = require('dotenv'); // For .env file 
const { connectDB } = require('./app/config/db');


dotenv.config(); // .env with config
const app = express();
connectDB()
require('./app/models')


app.use(express.json()); // use Express

// app.use(express.static(__dirname + '/public'));
// app.use('/uploads', express.static(__dirname + '/uploads'));

// Auth API router
// const authrouter = require('./app/router/authrouter/authrouter');
// app.use('/auth', authrouter);

// API tourist router
// const touristrouter = require('./app/router/apirouter/touristrouter');
// app.use('/api', touristrouter);

// API student router
const studentrouter = require('./app/router/Student.routes');
app.use('/api', studentrouter);

const authrouter = require('./app/router/Auth.routes');
app.use('/auth',authrouter);

const port = 3000
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});