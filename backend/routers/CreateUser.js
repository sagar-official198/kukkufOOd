const express = require('express');
const router = express.Router();
const User = require('../models/User.js');
const { body, validationResult } = require('express-validator');

const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");
const jwtSecret = "sagar_official198";


// 🔐 Signup Route
router.post("/createUser", 
  body('email').isEmail(),
  body('name').isLength({ min: 3 }),
  body('password', 'Password must be at least 5 characters long').isLength({ min: 5 }),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    try {
      const { name, email, password, location } = req.body;

      // ✅ Check if user already exists
      const userexist = await User.findOne({ email });
      if (userexist) {
        return res.status(400).json({ success: false, message: "Email already registered" });
      }

      // ✅ Hash password
      const salt = await bcrypt.genSalt(10);
      const secPassword = await bcrypt.hash(password, salt);

      // ✅ Create new user
      await User.create({
        name,
        email,
        password: secPassword,
        location
      });

      res.json({ success: true });

    } catch (error) {
      console.error("Signup error:", error);
      res.status(500).json({ success: false, message: "Internal Server Error" });
    }
});


// 🔐 Login Route
router.post("/loginUser", 
  body('email').isEmail(),
  body('password', 'Password must be at least 5 characters long').isLength({ min: 5 }),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    try {
      const { email, password } = req.body;

      const userData = await User.findOne({ email });
      if (!userData) {
        return res.status(400).json({ success: false, message: "Incorrect email or password" });
      }

      const passwordMatch = await bcrypt.compare(password, userData.password);
      if (!passwordMatch) {
        return res.status(400).json({ success: false, message: "Incorrect email or password" });
      }

      const authToken = jwt.sign({ _id: userData._id }, jwtSecret);
      return res.status(200).json({ success: true, authToken });

    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ success: false, message: "Internal Server Error" });
    }
});

module.exports = router;
