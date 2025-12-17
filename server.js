const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

app.use(cors());
app.use(express.json());

const enabledServices = (process.env.SERVICES || 'products,orders')
  .split(',')
  .map(s => s.trim().toLowerCase())
  .filter(Boolean);

const enableProducts = enabledServices.includes('products');
const enableOrders = enabledServices.includes('orders');

const productsModule = require('./products-service/server');
const ordersModule = require('./orders-service/server');

app.get('/health', (req, res) => {
  res.json({ ok: true, services: { products: enableProducts, orders: enableOrders } });
});

if (enableProducts) {
  app.use(productsModule);
}

if (enableOrders) {
  app.use(ordersModule);
}

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
  console.log(`Enabled services: ${enabledServices.join(', ') || '(none)'}`);
});
