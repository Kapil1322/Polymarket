const express = require('express');
const router = express.Router();
const { getFinanceMarkets } = require("../Controller/FinanceController");
router.get("/finance", getFinanceMarkets);
module.exports = router;