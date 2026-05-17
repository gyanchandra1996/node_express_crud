const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const authController = require('../controllers/authController');
const { redirectIfAuth } = require('../../../middleware/authMiddleware');

// GET /auth/login
router.get('/login', redirectIfAuth, authController.getLogin);

// POST /auth/login
router.post(
  '/login',
  redirectIfAuth,
  [
    body('email').isEmail().withMessage('Enter a valid email'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  authController.postLogin
);

// GET /auth/register
router.get('/register', redirectIfAuth, authController.getRegister);

// POST /auth/register
router.post(
  '/register',
  redirectIfAuth,
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Enter a valid email'),
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters'),
    body('confirmPassword').custom((value, { req }) => {
      if (value !== req.body.password) throw new Error('Passwords do not match');
      return true;
    }),
  ],
  authController.postRegister
);

// POST /auth/logout
router.post('/logout', authController.logout);

module.exports = router;
