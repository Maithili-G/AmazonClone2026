// backend-app/routes/auth.js


const router = require('express').Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// REGISTER
router.post('/register', async (req, res) => {
  try {
    // 1. Accept 'role' from request body
    const { name, email, password, role } = req.body; 
    
    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 2. Pass 'role' to new User. 
    // If frontend sends nothing, default to 'user'
    const newUser = new User({ 
        name, 
        email, 
        password: hashedPassword, 
        role: role || 'user' 
    });
    
    const savedUser = await newUser.save();
    res.json(savedUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// LOGIN (FIXED)

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validate User
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User does not exist" });

    // 2. Compare Password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    // 3. Sign Token (Added fallback secret to prevent crashes)
    const token = jwt.sign(
      { id: user._id, role: user.role }, 
      process.env.JWT_SECRET || "my_secret_key_123", 
      { expiresIn: '1h' } 
    );

    // 4. Send Cookie (FIXED HERE)
    res.cookie('token', token, {
      httpOnly: true,
      // CHANGE THIS: Force it to false for local development
      secure: false, 
      sameSite: 'lax' // 'strict' can sometimes block redirection on localhost
    }).send({ role: user.role, name: user.name });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// VERIFY LOGGED IN
router.get('/loggedIn', (req, res) => {
  try {
    const token = req.cookies.token;
    
    // FIX: Don't return 'false'. Return an object indicating failure.
    if (!token) return res.json({ status: false, role: null });

    const verified = jwt.verify(token, process.env.JWT_SECRET || "fallback_secret");
    
    // Success response
    res.send({ status: true, role: verified.role });
    
  } catch (err) {
    // FIX: Don't return 'false'. Return an object indicating failure.
    res.json({ status: false, role: null });
  }
});

// LOGOUT
router.get('/logout', (req, res) => {
  res.cookie('token', '', {
    httpOnly: true,
    expires: new Date(0),
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict'
  }).send();
});

module.exports = router;