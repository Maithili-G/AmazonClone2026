

// const router = require('express').Router();
// const Product = require('../models/Product');
// const jwt = require('jsonwebtoken');

// // --- MIDDLEWARE: VERIFY ADMIN ---
// const authAdmin = (req, res, next) => {
//   try {
//     const token = req.cookies.token;
//     if (!token) return res.status(401).json({ msg: "No token found" });

//     // Verify token with the SAME secret key used in auth.js
//     const verified = jwt.verify(token, process.env.JWT_SECRET || "amazon_clone_secret_key");
    
//     // Check if user is strictly an 'admin'
//     if (verified.role !== "admin") {
//       return res.status(403).json({ msg: "Access denied. Admins only." });
//     }

//     req.user = verified.id;
//     next();
//   } catch (err) {
//     res.status(401).json({ msg: "Token verification failed" });
//   }
// };

// // ---------------------------------------------------------
// // CRUD ROUTES
// // ---------------------------------------------------------

// // 1. GET ALL PRODUCTS (Public - Everyone can see)
// router.get('/', async (req, res) => {
//   try {
//     // Sort by _id -1 means "Newest Created First"
//     const products = await Product.find().sort({ _id: -1 }); 
//     res.json(products);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // 2. CREATE PRODUCT (Admin Only)
// router.post('/', authAdmin, async (req, res) => {
//   try {
//     const { title, description, price, category, image } = req.body;
    
//     if (!title || !price || !category)
//       return res.status(400).json({ msg: "Not all fields have been entered." });

//     const newProduct = new Product({
//       title, 
//       description, 
//       price, 
//       category, 
//       image,
//       rating: 0 // Default rating for new items
//     });

//     const savedProduct = await newProduct.save();
//     res.json(savedProduct);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // 3. UPDATE PRODUCT (Admin Only)
// router.put('/:id', authAdmin, async (req, res) => {
//   try {
//     const { title, description, price, category, image } = req.body;
    
//     const updatedProduct = await Product.findByIdAndUpdate(
//       req.params.id,
//       { title, description, price, category, image },
//       { new: true } // Returns the updated object, not the old one
//     );

//     res.json(updatedProduct);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // 4. DELETE PRODUCT (Admin Only)
// router.delete('/:id', authAdmin, async (req, res) => {
//   try {
//     await Product.findByIdAndDelete(req.params.id);
//     res.json({ msg: "Successfully deleted product" });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });


// router.post('/seed', async (req, res) => {
//   try {
//     // 1. Clear existing products to avoid duplicates
//     await Product.deleteMany({}); 

//     const categories = ['Electronics', 'Fashion', 'Home', 'Books', 'Toys', 'Beauty', 'Sports'];
//     const products = [];

//     // 2. Generate 150 Products
//     for (let i = 1; i <= 150; i++) {
//       const category = categories[Math.floor(Math.random() * categories.length)];
      
//       // Select keywords based on category for relevant images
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
//         description: `High-quality ${category.toLowerCase()} product. Features premium materials and modern design.`,
//         price: Math.floor(Math.random() * 500) + 50, // Price between 50 and 550
//         category: category,
//         // URL with keyword + lock to keep the image consistent per product
//         image: `https://loremflickr.com/200/200/${keyword}?lock=${i}`, 
//         rating: (Math.random() * 2 + 3).toFixed(1) // Rating 3.0 to 5.0
//       });
//     }

//     await Product.insertMany(products);
//     res.json({ message: "Successfully seeded 150 products with relevant images!" });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// module.exports = router;


const router = require('express').Router();
const Product = require('../models/Product');
const jwt = require('jsonwebtoken');

// --- MIDDLEWARE: VERIFY ADMIN ---
const authAdmin = (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ msg: "No token found" });

    const verified = jwt.verify(token, process.env.JWT_SECRET || "amazon_clone_secret_key");
    if (verified.role !== "admin") {
      return res.status(403).json({ msg: "Access denied. Admins only." });
    }
    req.user = verified.id;
    next();
  } catch (err) {
    res.status(401).json({ msg: "Token verification failed" });
  }
};

// 1. GET ALL PRODUCTS
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().sort({ _id: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. CREATE PRODUCT (Fix: Ensure price is a Number)
router.post('/', authAdmin, async (req, res) => {
  try {
    const { title, description, price, category, image } = req.body;
    
    if (!title || !price || !category)
      return res.status(400).json({ msg: "Not all fields have been entered." });

    const newProduct = new Product({
      title, 
      description, 
      price: Number(price), // <--- FIX: Force convert String to Number
      category, 
      image,
      rating: 0
    });

    const savedProduct = await newProduct.save();
    res.json(savedProduct);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. UPDATE PRODUCT (Fix: Ensure price is a Number)
router.put('/:id', authAdmin, async (req, res) => {
  try {
    const { title, description, price, category, image } = req.body;
    
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      { 
        title, 
        description, 
        price: Number(price), // <--- FIX: Force convert String to Number
        category, 
        image 
      },
      { new: true }
    );

    res.json(updatedProduct);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. DELETE PRODUCT
router.delete('/:id', authAdmin, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ msg: "Successfully deleted product" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5. SEED PRODUCTS
router.post('/seed', async (req, res) => {
  try {
    await Product.deleteMany({}); 
    const categories = ['Electronics', 'Fashion', 'Home', 'Books', 'Toys', 'Beauty', 'Sports'];
    const products = [];

    for (let i = 1; i <= 150; i++) {
      const category = categories[Math.floor(Math.random() * categories.length)];
      let keyword = 'object';
      if (category === 'Electronics') keyword = 'laptop,mobile,tech';
      if (category === 'Fashion') keyword = 'fashion,shirt,dress';
      if (category === 'Home') keyword = 'furniture,decor,house';
      
      products.push({
        title: `${category} Premium Item ${i}`,
        description: `High-quality ${category.toLowerCase()} product.`,
        price: Math.floor(Math.random() * 500) + 50, // This is already a Number
        category: category,
        image: `https://loremflickr.com/200/200/${keyword}?lock=${i}`, 
        rating: (Math.random() * 2 + 3).toFixed(1)
      });
      
    }

    await Product.insertMany(products);
    res.json({ message: "Seeded 150 products" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;