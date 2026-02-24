const express = require('express');
const router = express.Router();
const { getGeopoliticsMarkets } = require("../Controller/GeopoliticsController");
router.get("/geopolitics", getGeopoliticsMarkets);
module.exports = router;