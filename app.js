// basic setup 
const express = require('express');
const app = express();
// security midlwaare
 const helmet = require('helmet');
 const rateLimit = require('express-rate-limit');
 const mongoSanitize = require('express-mongo-sanitize');
 const xss = require('xss-clean');
 const hpp = require('hpp');
 const cors = require('cors'); 

 //  Database connection
const mongoose = require('mongoose');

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













module.exports = app;