const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();

function loadProducts() {
  const filePath = path.join(__dirname, '..', 'data', 'products.json');
  const raw = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(raw);
}

router.get('/products', (req, res) => {
  res.json(loadProducts());
});

router.get('/products/:id', (req, res) => {
  const products = loadProducts();
  const product = products.find(p => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

module.exports = router;
