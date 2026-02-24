const express = require('express');
const router = express.Router();
const { getTrendingMarkets } = require("../Controller/TrendingController");
router.get("/trending", getTrendingMarkets);
module.exports = router;
