

// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const cookieParser = require('cookie-parser'); // 1. IMPORT
// require('dotenv').config();

// const app = express();

// app.use(express.json());
// app.use(cookieParser()); // <--- THIS READS THE COOKIE

// app.use(cors({
//   origin: ["http://localhost:5173", "http://127.0.0.1:5173"], 
//   credentials: true 
// }));

// app.use((req, res, next) => {
//     console.log(`Request to ${req.url}, Cookies:`, req.cookies); 
//     next();
// });

// // ... Routes ...
// app.use('/auth', require('./routes/auth'));
// app.use('/products', require('./routes/productRouter'));
// app.use('/cart', require('./routes/cartRouter'));
// app.use('/orders', require('./routes/orderRouter'));

// // ... DB Connection ...
// mongoose.connect('mongodb://127.0.0.1:27017/amazon_clone1')
//   .then(() => console.log('MongoDB Connected'))
//   .catch(err => console.log(err));

// app.listen(5000, () => console.log('Server running on port 5000'));



const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit'); // 1. Import Rate Limit
require('dotenv').config();

const app = express();

// --- RATE LIMITING ---

// 1. Global Limiter (Applied to ALL routes)
// Prevents spamming your API
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per 15 mins
  message: "Too many requests from this IP, please try again later"
});
app.use(limiter); // <--- FIXED: Applies to products, cart, orders, etc.

// 2. Auth Limiter (Stricter)
// Prevents password guessing attacks
const authLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10, // Only 20 login/register attempts per hour
  message: "Too many login attempts, please try again later."
});
// This applies ON TOP of the global limiter specifically for /auth
app.use('/auth', authLimiter);


// --- STANDARD MIDDLEWARE ---
app.use(express.json()); 
app.use(cookieParser());
app.use(cors({
  origin: ["http://localhost:5173", "http://127.0.0.1:5173"], 
  credentials: true 
}));

// --- ROUTES ---
app.use('/auth', require('./routes/auth'));
app.use('/products', require('./routes/productRouter'));
app.use('/cart', require('./routes/cartRouter'));
app.use('/orders', require('./routes/orderRouter'));

// --- DB CONNECTION ---
mongoose.connect('mongodb://127.0.0.1:27017/amazon_clone1')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

app.listen(5000, () => console.log('Server running on port 5000'));