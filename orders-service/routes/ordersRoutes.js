const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();

function loadOrders() {
  const filePath = path.join(__dirname, '..', 'data', 'orders.json');
  const raw = fs.readFileSync(filePath, 'utf8');
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : (parsed.orders || []);
}

router.get('/orders', (req, res) => {
  res.json(loadOrders());
});

router.get('/orders/:id', (req, res) => {
  const orders = loadOrders();
  const order = orders.find(o => String(o.id) === String(req.params.id));
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json(order);
});

module.exports = router;
