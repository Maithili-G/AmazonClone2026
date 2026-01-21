// // backend-app/server.js

// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const cookieParser = require('cookie-parser');
// // Ensure this path is correct based on your folder structure
// const authRouter = require('./routes/auth'); 
// require('dotenv').config();

// const app = express();

// // Middleware
// app.use(express.json());
// app.use(cookieParser());
// app.use(cors({
//   origin: ["http://localhost:5173", "http://localhost:3000"], // Add your frontend URL here
//   credentials: true // CRITICAL: This allows cookies to be sent
// }));

// // Routes
// app.use('/auth', authRouter);

// // DB Connection - HARDCODED LOCAL IP
// // I added "/amazon_clone" at the end to automatically create that database
// mongoose.connect('mongodb://127.0.0.1:27017/amazon_clone1')
//   .then(() => console.log('MongoDB Connected'))
//   .catch(err => console.log(err));

// app.listen(5000, () => console.log('Server running on port 5000'));


const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:3000"], 
  credentials: true 
}));


app.use('/auth', require('./routes/auth'));


app.use('/products', require('./routes/productRouter'));


app.use('/cart', require('./routes/cartRouter'));


app.use('/orders', require('./routes/orderRouter')); 


// DB Connection
mongoose.connect('mongodb://127.0.0.1:27017/amazon_clone1')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

app.listen(5000, () => console.log('Server running on port 5000'));