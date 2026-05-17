const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const productController = require('../controllers/productController');

const productValidation = [
  body('name').trim().notEmpty().withMessage('Product name is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('price')
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('category').trim().notEmpty().withMessage('Category is required'),
  body('stock')
    .isInt({ min: 0 })
    .withMessage('Stock must be a non-negative integer'),
];

// GET  /products         → List all
router.get('/', productController.index);

// GET  /products/new     → New product form
router.get('/new', productController.newForm);

// POST /products         → Create product
router.post('/', productValidation, productController.create);

// GET  /products/:id     → Show single product
router.get('/:id', productController.show);

// GET  /products/:id/edit → Edit form
router.get('/:id/edit', productController.editForm);

// PUT  /products/:id     → Update product
router.put('/:id', productValidation, productController.update);

// DELETE /products/:id  → Delete product
router.delete('/:id', productController.destroy);

module.exports = router;
