


const router = require('express').Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// CONSTANT SECRET KEY (Must match other files!)
const ACCESS_SECRET = process.env.JWT_SECRET || "amazon_clone_secret_key";
const REFRESH_SECRET = process.env.REFRESH_SECRET || "amazon_clone_refresh_secret";

// --- REGISTER ---
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body; 

    if (await User.findOne({ email })) 
      return res.status(400).json({ message: "User already exists" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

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


router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User does not exist" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    // 1. I Generate Access Token (Valid for 24 hours)
    const accessToken = jwt.sign(
      { id: user._id, role: user.role },
      ACCESS_SECRET, 
      { expiresIn: '24h' } 
    );

    // 2. Now I Generate Refresh Token (Valid for 7 days)
    const refreshToken = jwt.sign(
      { id: user._id, role: user.role },
      REFRESH_SECRET,
      { expiresIn: '7d' }
    );

    // 3. Send Cookies
    res.cookie('token', accessToken, {
      httpOnly: true,
      secure: false, // Localhost = false
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    });

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: false, 
      sameSite: 'lax',
      path: '/auth/refresh',
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });

    res.send({ role: user.role, name: user.name });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// --- LOGGED IN CHECK ---
router.get('/loggedIn', (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.json({ status: false, role: null });

    const verified = jwt.verify(token, ACCESS_SECRET);
    res.send({ status: true, role: verified.role });
    
  } catch (err) {
    res.json({ status: false, role: null });
  }
});

// --- LOGOUT ---
router.get('/logout', (req, res) => {
  res.cookie('token', '', { httpOnly: true, expires: new Date(0) });
  res.cookie('refreshToken', '', { httpOnly: true, expires: new Date(0), path: '/auth/refresh' });
  res.send();
});

module.exports = router;



