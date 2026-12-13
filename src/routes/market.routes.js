const express = require('express');

const router = express.Router();

const marketController = require('../controllers/market.controller');

router.get('/price', marketController.getMarketPrice);

module.exports = router;