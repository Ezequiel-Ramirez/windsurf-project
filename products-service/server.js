const express = require('express');
 
const productsRoutes = require('./routes/productsRoutes');

const router = express.Router();

router.use('/api', productsRoutes);

module.exports = router;
