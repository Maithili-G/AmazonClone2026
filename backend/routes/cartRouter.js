

// const router = require('express').Router();
// const User = require('../models/User');
// const jwt = require('jsonwebtoken');

// // ---------------------------------------------------------
// // REAL AUTHENTICATION MIDDLEWARE
// // ---------------------------------------------------------
// const auth = (req, res, next) => {
//   try {
//     const token = req.cookies.token;
//     if (!token) return res.status(401).json({ msg: "No token found. Please login." });

//     const verified = jwt.verify(token, process.env.JWT_SECRET || "my_secret_key_123");
//     req.user = verified.id; // Sets the REAL user ID
//     next();
//   } catch (err) {
//     res.status(401).json({ msg: "Token verification failed." });
//   }
// };

// // ---------------------------------------------------------
// // CART ROUTES
// // ---------------------------------------------------------

// // ADD TO CART
// router.post('/add', auth, async (req, res) => {
//   try {
//     const { productId, quantity } = req.body;
//     const user = await User.findById(req.user);

//     // Check if item exists
//     const itemIndex = user.cart.findIndex(item => item.product == productId);
    
//     if (itemIndex > -1) {
//       user.cart[itemIndex].quantity += quantity; // Update quantity
//     } else {
//       user.cart.push({ product: productId, quantity }); // Add new
//     }
    
//     await user.save();
//     res.json(user.cart);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message });
//   }
// });

// // GET CART
// router.get('/', auth, async (req, res) => {
//   try {
//     const user = await User.findById(req.user).populate('cart.product');
//     res.json(user.cart);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message });
//   }
// });

// // REMOVE ITEM
// router.post('/remove', auth, async (req, res) => {
//   try {
//     const { productId } = req.body;
//     const user = await User.findById(req.user);

//     // Filter out the item
//     user.cart = user.cart.filter(item => item.product != productId);
    
//     await user.save();
//     res.json(user.cart);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message });
//   }
// });

// module.exports = router;



const router = require('express').Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// ---------------------------------------------------------
// AUTH MIDDLEWARE (Must match auth.js secret)
// ---------------------------------------------------------
const auth = (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ msg: "No token found" });

    // CRITICAL: This key MUST match the one used in auth.js login route
    const verified = jwt.verify(token, process.env.JWT_SECRET || "amazon_clone_secret_key");
    
    req.user = verified.id;
    next();
  } catch (err) {
    res.status(401).json({ msg: "Token verification failed" });
  }
};

// ---------------------------------------------------------
// ROUTES
// ---------------------------------------------------------

// 1. ADD TO CART
router.post('/add', auth, async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const user = await User.findById(req.user);

    // Find if product exists in cart
    const itemIndex = user.cart.findIndex(item => item.product == productId);
    
    if (itemIndex > -1) {
      // Product exists, update quantity
      user.cart[itemIndex].quantity += quantity;
    } else {
      // New product, push to array
      user.cart.push({ product: productId, quantity });
    }
    
    await user.save();
    res.json(user.cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// 2. GET CART ITEMS
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user).populate('cart.product');
    res.json(user.cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// 3. REMOVE ITEM
router.post('/remove', auth, async (req, res) => {
  try {
    const { productId } = req.body;
    const user = await User.findById(req.user);

    // Remove item from array
    user.cart = user.cart.filter(item => item.product != productId);
    
    await user.save();
    res.json(user.cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;