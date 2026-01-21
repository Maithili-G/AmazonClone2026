// const router = require('express').Router();
// const Order = require('../models/Order');
// const Product = require('../models/Product');
// const User = require('../models/User');
// const jwt = require('jsonwebtoken');
// const { v4: uuidv4 } = require('uuid'); // Make sure to run: npm install uuid

// // Middleware
// const auth = (req, res, next) => {
//   try {
//     const token = req.cookies.token;
//     if (!token) return res.status(401).json({ msg: "No token" });
//     const verified = jwt.verify(token, process.env.JWT_SECRET || "fallback_secret");
//     req.user = verified.id;
//     next();
//   } catch (err) {
//     res.status(401).json({ msg: "Token failed" });
//   }
// };

// // 1. PLACE ORDER (Calculate GST & Generate ID)
// router.post('/place', auth, async (req, res) => {
//   try {
//     const user = await User.findById(req.user).populate('cart.product');
    
//     if (user.cart.length === 0) return res.status(400).json({ msg: "Cart is empty" });

//     // Calculate Prices
//     let subtotal = 0;
//     const orderProducts = user.cart.map(item => {
//       subtotal += item.product.price * item.quantity;
//       return {
//         product: item.product, // Save snapshot of product
//         quantity: item.quantity
//       };
//     });

//     // FIXED LINE BELOW: Removed citation text
//     [cite_start]
//     const gstRate = 0.18; // 18% GST [cite: 23]
//     const tax = subtotal * gstRate;
//     const total = subtotal + tax;

//     // Generate Order ID (e.g., ORD-1234-5678)
//     const uniqueId = `ORD-${uuidv4().slice(0, 8).toUpperCase()}`;

//     const newOrder = new Order({
//       userId: req.user,
//       orderId: uniqueId,
//       products: orderProducts,
//       subtotal,
//       tax,
//       total
//     });

//     await newOrder.save();

//     // Clear User Cart after order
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
//     const orders = await Order.find({ userId: req.user }).sort({ createdAt: -1 });
//     res.json(orders);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // 3. SEED 30 DUMMY PRODUCTS (Run once)
// router.post('/seed', async (req, res) => {
//   try {
//     await Product.deleteMany({}); // Clear old data first

//     const categories = ['Electronics', 'Fashion', 'Home', 'Books', 'Toys'];
//     const products = [];

//     for (let i = 1; i <= 30; i++) {
//       const category = categories[Math.floor(Math.random() * categories.length)];
//       products.push({
//         title: `${category} Product ${i} - Premium Quality`,
//         description: `This is a high-quality ${category.toLowerCase()} item number ${i}. Great value for money.`,
//         price: Math.floor(Math.random() * 200) + 10, // Random price 10-210
//         category: category,
//         image: `https://picsum.photos/seed/${i}/300/300`, // Random dynamic image
//         rating: (Math.random() * 2 + 3).toFixed(1) // Random rating 3.0 - 5.0
//       });
//     }

//     await Product.insertMany(products);
//     res.json({ message: "30 Products Seeded Successfully!" });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// module.exports = router;


const router = require('express').Router();
const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');
const { v4: uuidv4 } = require('uuid'); 

// ---------------------------------------------------------
// ⚠️ DEV MODE: BYPASS AUTHENTICATION MIDDLEWARE
// Finds the first user in the DB and uses their ID for all requests
// ---------------------------------------------------------
const auth = async (req, res, next) => {
  try {
    const user = await User.findOne(); 
    
    if (!user) {
      return res.status(500).json({ msg: "DEV ERROR: No users found in DB. Register a user first." });
    }
    
    // Manually set the user ID
    req.user = user._id; 
    console.log(`Bypassing Auth (Orders): Using user ${user.email}`); 
    next(); 
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ---------------------------------------------------------
// ORDER ROUTES
// ---------------------------------------------------------

// 1. PLACE ORDER (Calculate GST & Generate ID)
router.post('/place', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user).populate('cart.product');
    
    if (user.cart.length === 0) return res.status(400).json({ msg: "Cart is empty" });

    // Calculate Prices
    let subtotal = 0;
    const orderProducts = user.cart.map(item => {
      subtotal += item.product.price * item.quantity;
      return {
        product: item.product, // Save snapshot of product
        quantity: item.quantity
      };
    });

    const gstRate = 0.18; // 18% GST
    const tax = subtotal * gstRate;
    const total = subtotal + tax;

    // Generate Order ID (e.g., ORD-1234-5678)
    const uniqueId = `ORD-${uuidv4().slice(0, 8).toUpperCase()}`;

    const newOrder = new Order({
      userId: req.user,
      orderId: uniqueId,
      products: orderProducts,
      subtotal,
      tax,
      total
    });

    await newOrder.save();

    // Clear User Cart after order
    user.cart = []; 
    await user.save();

    res.json({ message: "Order placed successfully!", orderId: uniqueId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. GET USER ORDERS
// router.get('/', auth, async (req, res) => {
//   try {
//     const orders = await Order.find({ userId: req.user }).sort({ createdAt: -1 });
//     res.json(orders);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });


// 2. GET USER ORDERS
router.get('/', auth, async (req, res) => {
  try {
    // We use .populate() to get the User's Name and Email attached to the order
    const orders = await Order.find({ userId: req.user })
      .sort({ createdAt: -1 })
      .populate('userId', 'name email'); // <--- ADD THIS LINE
      
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// 3. SEED 30 DUMMY PRODUCTS (Run once)
router.post('/seed', async (req, res) => {
  try {
    await Product.deleteMany({}); // Clear old data first

    const categories = ['Electronics', 'Fashion', 'Home', 'Books', 'Toys'];
    const products = [];

    for (let i = 1; i <= 30; i++) {
      const category = categories[Math.floor(Math.random() * categories.length)];
      products.push({
        title: `${category} Product ${i} - Premium Quality`,
        description: `This is a high-quality ${category.toLowerCase()} item number ${i}. Great value for money.`,
        price: Math.floor(Math.random() * 200) + 10, // Random price 10-210
        category: category,
        image: `https://picsum.photos/seed/${i}/300/300`, // Random dynamic image
        rating: (Math.random() * 2 + 3).toFixed(1) // Random rating 3.0 - 5.0
      });
    }

    await Product.insertMany(products);
    res.json({ message: "30 Products Seeded Successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;