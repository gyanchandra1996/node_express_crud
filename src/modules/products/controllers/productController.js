const { validationResult } = require('express-validator');
const Product = require('../models/Product');

const CATEGORIES = ['Electronics','Clothing','Home & Kitchen','Sports','Books','Toys','Other'];

// GET /products — list all
exports.index = async (req, res) => {
  try {
    const { search, category } = req.query;
    const filter = {};

    if (search) filter.name = { $regex: search, $options: 'i' };
    if (category) filter.category = category;

    const products = await Product.find(filter).sort({ createdAt: -1 });

    res.render('products/views/index', {
      title: 'Products',
      products,
      categories: CATEGORIES,
      search: search || '',
      selectedCategory: category || '',
    });
  } catch (err) {
    console.error(err);
    req.flash('error', 'Failed to load products.');
    res.redirect('/');
  }
};

// GET /products/new
exports.newForm = (req, res) => {
  res.render('products/views/form', {
    title: 'Add Product',
    product: {},
    errors: [],
    action: '/products',
    method: 'POST',
    categories: CATEGORIES,
  });
};

// POST /products — create
exports.create = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.render('products/views/form', {
      title: 'Add Product',
      product: req.body,
      errors: errors.array(),
      action: '/products',
      method: 'POST',
      categories: CATEGORIES,
    });
  }

  try {
    const { name, description, price, category, stock } = req.body;
    const product = await Product.create({ name, description, price, category, stock });
    req.flash('success', `Product "${product.name}" created successfully.`);
    res.redirect('/products');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Failed to create product.');
    res.redirect('/products/new');
  }
};

// GET /products/:id — show
exports.show = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      req.flash('error', 'Product not found.');
      return res.redirect('/products');
    }
    res.render('products/views/show', { title: product.name, product });
  } catch (err) {
    req.flash('error', 'Product not found.');
    res.redirect('/products');
  }
};

// GET /products/:id/edit
exports.editForm = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      req.flash('error', 'Product not found.');
      return res.redirect('/products');
    }
    res.render('products/views/form', {
      title: 'Edit Product',
      product,
      errors: [],
      action: `/products/${product._id}?_method=PUT`,
      method: 'POST',
      categories: CATEGORIES,
    });
  } catch (err) {
    req.flash('error', 'Product not found.');
    res.redirect('/products');
  }
};

// PUT /products/:id — update
exports.update = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.render('products/views/form', {
      title: 'Edit Product',
      product: { ...req.body, _id: req.params.id },
      errors: errors.array(),
      action: `/products/${req.params.id}?_method=PUT`,
      method: 'POST',
      categories: CATEGORIES,
    });
  }

  try {
    const { name, description, price, category, stock } = req.body;
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { name, description, price, category, stock },
      { new: true, runValidators: true }
    );

    if (!product) {
      req.flash('error', 'Product not found.');
      return res.redirect('/products');
    }

    req.flash('success', `Product "${product.name}" updated successfully.`);
    res.redirect(`/products/${product._id}`);
  } catch (err) {
    console.error(err);
    req.flash('error', 'Failed to update product.');
    res.redirect('/products');
  }
};

// DELETE /products/:id
exports.destroy = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) req.flash('error', 'Product not found.');
    else req.flash('success', 'Product deleted successfully.');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Failed to delete product.');
  }
  res.redirect('/products');
};
