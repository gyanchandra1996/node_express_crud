// In-memory product store — replace with a real DB
const products = [
  {
    id: '1',
    name: 'Wireless Headphones',
    description: 'Premium noise-cancelling over-ear headphones.',
    price: 2999,
    category: 'Electronics',
    stock: 50,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Mechanical Keyboard',
    description: 'Compact TKL keyboard with tactile switches.',
    price: 4599,
    category: 'Electronics',
    stock: 30,
    createdAt: new Date().toISOString(),
  },
];

module.exports = {
  findAll: () => products,
  findById: (id) => products.find((p) => p.id === id),
  create: (product) => {
    products.push(product);
    return product;
  },
  update: (id, data) => {
    const idx = products.findIndex((p) => p.id === id);
    if (idx === -1) return null;
    products[idx] = { ...products[idx], ...data };
    return products[idx];
  },
  delete: (id) => {
    const idx = products.findIndex((p) => p.id === id);
    if (idx === -1) return false;
    products.splice(idx, 1);
    return true;
  },
};
