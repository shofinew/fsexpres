// basic setup 
const express = require('express');
const app = express();
const route = require('./src/routes/api');
// security midlwaare
 const helmet = require('helmet');
 const rateLimit = require('express-rate-limit');
 const mongoSanitize = require('express-mongo-sanitize');
 const xss = require('xss-clean');
 const hpp = require('hpp');
 const cors = require('cors'); 

 //  Database connection
const mongoose = require('mongoose');
const url = "mongodb://localhost:27017/mydatabase";
mongoose.connect(url)
  .then(() => console.log('MongoDB connected...'))
  .catch(err => console.log(err));

// Security middleware implementation
app.use(helmet());
app.use(rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 100  
}));
app.use(mongoSanitize());
app.use(xss());
app.use(hpp());
app.use(cors());
app.use(express.json());


// default api route 


app.use('/api', route);










module.exports = app;