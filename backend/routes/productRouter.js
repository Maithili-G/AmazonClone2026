const router = require('express').Router();
const Product = require('../models/Product');

// GET ALL PRODUCTS (Browsing) [cite: 6]
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// SEED DATA (Run this ONCE via Postman to fill DB)
router.post('/seed', async (req, res) => {
  try {
    const products = [
      { title: "Wireless Headphones", description: "Noise cancelling", price: 99, category: "Electronics", image: "https://via.placeholder.com/150" },
      { title: "Gaming Mouse", description: "RGB Lighting", price: 49, category: "Electronics", image: "https://via.placeholder.com/150" },
      { title: "Coffee Maker", description: "Brews in 5 mins", price: 120, category: "Home", image: "https://via.placeholder.com/150" },
      { title: "Running Shoes", description: "Comfortable foam", price: 80, category: "Fashion", image: "https://via.placeholder.com/150" }
    ];
    await Product.insertMany(products);
    res.json({ message: "Products added!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;