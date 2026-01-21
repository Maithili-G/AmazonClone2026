
// const router = require('express').Router();
// const User = require('../models/User');
// const jwt = require('jsonwebtoken');

// // FIX: Robust Auth Middleware
// const auth = (req, res, next) => {
//   try {
//     const token = req.cookies.token;
    
//     // 1. Check if token exists
//     if (!token) {
//       console.log("Auth Failed: No Token in Cookie");
//       return res.status(401).json({ msg: "No token found" });
//     }

//     // 2. Verify with Fallback Secret (Matches your login route)
//     const verified = jwt.verify(token, process.env.JWT_SECRET || "fallback_secret");
    
//     req.user = verified.id;
//     next();
//   } catch (err) {
//     console.error("Auth Verification Error:", err.message);
//     res.status(401).json({ msg: "Token verification failed" });
//   }
// };

// // ... keep your router.post('/add') and router.get('/') code the same ...
// // ... just use the 'auth' variable defined above ...

// router.post('/add', auth, async (req, res) => {
//     // ... your existing add to cart logic ...
//     try {
//         const { productId, quantity } = req.body;
//         const user = await User.findById(req.user);

//         // Check if item exists in cart
//         const itemIndex = user.cart.findIndex(item => item.product == productId);
        
//         if (itemIndex > -1) {
//           user.cart[itemIndex].quantity += quantity; // Update quantity
//         } else {
//           user.cart.push({ product: productId, quantity }); // Add new
//         }
        
//         await user.save();
//         res.json(user.cart);
//       } catch (err) {
//         res.status(500).json({ error: err.message });
//       }
// });

// router.get('/', auth, async (req, res) => {
//     // ... your existing get cart logic ...
//     try {
//         const user = await User.findById(req.user).populate('cart.product');
//         res.json(user.cart);
//       } catch (err) {
//         res.status(500).json({ error: err.message });
//       }
// });

// module.exports = router;



const router = require('express').Router();
const User = require('../models/User');

// ---------------------------------------------------------
// ⚠️ DEV MODE: BYPASS AUTHENTICATION MIDDLEWARE
// This middleware automatically finds the first user in the DB
// and assigns their ID to the request, skipping all token checks.
// ---------------------------------------------------------
const auth = async (req, res, next) => {
  try {
    // Find the first user in the database
    const user = await User.findOne(); 
    
    if (!user) {
      return res.status(500).json({ msg: "DEV ERROR: No users found in DB to impersonate. Please register at least one user." });
    }
    
    // Manually set the user ID for the next steps
    req.user = user._id; 
    console.log(`Bypassing Auth: Using user ${user.email}`); // Optional: logs who is "logged in"
    next(); 
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ---------------------------------------------------------
// CART ROUTES
// ---------------------------------------------------------

// ADD TO CART
router.post('/add', auth, async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const user = await User.findById(req.user);

    // Check if item exists in cart
    const itemIndex = user.cart.findIndex(item => item.product == productId);
    
    if (itemIndex > -1) {
      user.cart[itemIndex].quantity += quantity; // Update quantity
    } else {
      user.cart.push({ product: productId, quantity }); // Add new
    }
    
    await user.save();
    res.json(user.cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



// GET CART ITEMS
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user).populate('cart.product');
    res.json(user.cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



// ... existing code ...

// REMOVE ITEM FROM CART
router.post('/remove', auth, async (req, res) => {
  try {
    const { productId } = req.body;
    const user = await User.findById(req.user);

    // Filter out the product to remove it
    user.cart = user.cart.filter(item => item.product != productId);
    
    await user.save();
    res.json(user.cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
