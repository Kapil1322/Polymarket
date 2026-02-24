const express = require('express');
const router = express.Router();
const { getEconomyMarkets } = require("../Controller/EconomyController");
router.get("/economy", getEconomyMarkets);
module.exports = router;