

// const router = require('express').Router();
// const Order = require('../models/Order');
// const Product = require('../models/Product');
// const User = require('../models/User');
// const jwt = require('jsonwebtoken');
// const { v4: uuidv4 } = require('uuid'); 


// const auth = (req, res, next) => {
//   try {
//     const token = req.cookies.token;
//     if (!token) return res.status(401).json({ msg: "No token, authorization denied" });

//     const verified = jwt.verify(token, process.env.JWT_SECRET || "my_secret_key_123");
//     req.user = verified.id; // Sets the REAL user ID
//     next();
//   } catch (err) {
//     res.status(401).json({ msg: "Token is not valid" });
//   }
// };

// // ---------------------------------------------------------
// // ORDER ROUTES
// // ---------------------------------------------------------

// // 1. PLACE ORDER
// router.post('/place', auth, async (req, res) => {
//   try {
//     const user = await User.findById(req.user).populate('cart.product');
    
//     if (user.cart.length === 0) return res.status(400).json({ msg: "Cart is empty" });

//     // Calculate Prices & Create Product Snapshots
//     let subtotal = 0;
//     const orderProducts = user.cart.map(item => {
//       subtotal += item.product.price * item.quantity;
//       return {
//         product: item.product, 
//         quantity: item.quantity
//       };
//     });

//     const gstRate = 0.18; 
//     const tax = subtotal * gstRate;
//     const total = subtotal + tax;

//     // Generate Order ID
//     const uniqueId = `ORD-${uuidv4().slice(0, 8).toUpperCase()}`;

//     const newOrder = new Order({
//       userId: req.user, // Uses the logged-in User ID
//       orderId: uniqueId,
//       products: orderProducts,
//       subtotal,
//       tax,
//       total
//     });

//     await newOrder.save();

//     // Clear User Cart
//     user.cart = []; 
//     await user.save();

//     res.json({ message: "Order placed successfully!", orderId: uniqueId });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // 2. GET USER ORDERS
// router.get('/', auth, async (req, res) => {
//   try {
//     const orders = await Order.find({ userId: req.user })
//       .sort({ createdAt: -1 })
//       .populate('userId', 'name email'); 
      
//     res.json(orders);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // 3. SEED 150 SMART PRODUCTS (No Auth Required)
// router.post('/seed', async (req, res) => {
//   try {
//     await Product.deleteMany({}); // Clear old data

//     const categories = ['Electronics', 'Fashion', 'Home', 'Books', 'Toys', 'Beauty', 'Sports'];
//     const products = [];

//     for (let i = 1; i <= 150; i++) {
//       const category = categories[Math.floor(Math.random() * categories.length)];
      
//       // Smart Keywords for Images
//       let keyword = 'object';
//       if (category === 'Electronics') keyword = 'laptop,mobile,tech';
//       if (category === 'Fashion') keyword = 'fashion,shirt,dress';
//       if (category === 'Home') keyword = 'furniture,decor,house';
//       if (category === 'Books') keyword = 'book,library,reading';
//       if (category === 'Toys') keyword = 'toy,lego,game';
//       if (category === 'Beauty') keyword = 'cosmetics,makeup';
//       if (category === 'Sports') keyword = 'sport,football,gym';

//       products.push({
//         title: `${category} Premium Item ${i}`,
//         description: `High-quality ${category.toLowerCase()} product number ${i}. Features premium materials.`,
//         price: Math.floor(Math.random() * 500) + 50, // Price 50-550
//         category: category,
//         // Consistent Image per Product ID
//         image: `https://loremflickr.com/200/200/${keyword}?lock=${i}`, 
//         rating: (Math.random() * 2 + 3).toFixed(1)
//       });
//     }

//     await Product.insertMany(products);
//     res.json({ message: "DB Scaled: 150 Products with Relevant Images Seeded!" });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// module.exports = router;



const router = require('express').Router();
const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid'); 

// FIX: Match the secret key with auth.js
const auth = (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ msg: "No token found" });

    const verified = jwt.verify(token, process.env.JWT_SECRET || "amazon_clone_secret_key");
    req.user = verified.id;
    next();
  } catch (err) {
    res.status(401).json({ msg: "Token verification failed" });
  }
};

// ... Routes ...
router.post('/place', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user).populate('cart.product');
    if (user.cart.length === 0) return res.status(400).json({ msg: "Cart is empty" });

    let subtotal = 0;
    const orderProducts = user.cart.map(item => {
      subtotal += item.product.price * item.quantity;
      return { product: item.product, quantity: item.quantity };
    });

    const uniqueId = `ORD-${uuidv4().slice(0, 8).toUpperCase()}`;
    const newOrder = new Order({
      userId: req.user,
      orderId: uniqueId,
      products: orderProducts,
      subtotal,
      tax: subtotal * 0.18,
      total: subtotal * 1.18
    });

    await newOrder.save();
    user.cart = []; 
    await user.save();
    res.json({ message: "Order placed!", orderId: uniqueId });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user }).sort({ createdAt: -1 }).populate('userId', 'name email'); 
    res.json(orders);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Keep your SEED route as is...
module.exports = router;