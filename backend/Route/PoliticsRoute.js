const express = require('express');
const router = express.Router();
const { getPoliticsMarkets } = require("../Controller/PoliticsController");
router.get("/politics", getPoliticsMarkets);
module.exports = router;