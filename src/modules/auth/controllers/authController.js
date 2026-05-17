const { validationResult } = require('express-validator');
const User = require('../models/User');

// GET /auth/login
exports.getLogin = (req, res) => {
  res.render('auth/views/login', { title: 'Login', errors: [] });
};

// POST /auth/login
exports.postLogin = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.render('auth/views/login', { title: 'Login', errors: errors.array() });
  }

  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.render('auth/views/login', { title: 'Login', errors: [{ msg: 'Invalid email or password' }] });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.render('auth/views/login', { title: 'Login', errors: [{ msg: 'Invalid email or password' }] });
    }

    req.session.user = { id: user._id.toString(), name: user.name, email: user.email };
    req.flash('success', `Welcome back, ${user.name}!`);
    res.redirect('/products');
  } catch (err) {
    console.error('Login error:', err);
    res.render('auth/views/login', { title: 'Login', errors: [{ msg: 'Something went wrong. Please try again.' }] });
  }
};

// GET /auth/register
exports.getRegister = (req, res) => {
  res.render('auth/views/register', { title: 'Register', errors: [] });
};

// POST /auth/register
exports.postRegister = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.render('auth/views/register', { title: 'Register', errors: errors.array() });
  }

  try {
    const { name, email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing) {
      return res.render('auth/views/register', { title: 'Register', errors: [{ msg: 'Email is already registered' }] });
    }

    // Password hashed automatically via pre-save hook in User model
    const user = await User.create({ name, email, password });
    req.session.user = { id: user._id.toString(), name: user.name, email: user.email };
    req.flash('success', `Account created! Welcome, ${name}!`);
    res.redirect('/products');
  } catch (err) {
    console.error('Register error:', err);
    res.render('auth/views/register', { title: 'Register', errors: [{ msg: 'Something went wrong. Please try again.' }] });
  }
};

// POST /auth/logout
exports.logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) console.error('Session destroy error:', err);
    res.redirect('/auth/login');
  });
};
