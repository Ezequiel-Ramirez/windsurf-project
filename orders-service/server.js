const express = require('express');
 
const ordersRoutes = require('./routes/ordersRoutes');

const router = express.Router();

router.use('/api', ordersRoutes);

module.exports = router;
