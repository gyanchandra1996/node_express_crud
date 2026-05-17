const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const methodOverride = require('method-override');
const path = require('path');
require('dotenv').config();

const connectDB = require('./config/db');
const authRoutes = require('./modules/auth/routes/authRoutes');
const productRoutes = require('./modules/products/routes/productRoutes');
const { requireAuth } = require('./middleware/authMiddleware');

// Connect to MongoDB
connectDB();

const app = express();

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'modules'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, '../public')));

// Session
app.use(session({
  secret: process.env.SESSION_SECRET || 'supersecretkey',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 24 },
}));

// Flash messages
app.use(flash());

// Global locals for views
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  next();
});

// Routes
app.use('/auth', authRoutes);
app.use('/products', requireAuth, productRoutes);

// Root redirect
app.get('/', (req, res) => {
  if (req.session.user) return res.redirect('/products');
  res.redirect('/auth/login');
});

// 404
app.use((req, res) => {
  res.status(404).render('auth/views/error', {
    title: '404 Not Found',
    message: 'The page you are looking for does not exist.',
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('auth/views/error', {
    title: '500 Server Error',
    message: 'Something went wrong on our end.',
  });
});

module.exports = app;
