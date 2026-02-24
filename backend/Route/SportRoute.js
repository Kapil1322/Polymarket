const express = require('express');
const router = express.Router();
const { getSportMarkets } = require("../Controller/SportController");
router.get("/sport", getSportMarkets);
module.exports = router;