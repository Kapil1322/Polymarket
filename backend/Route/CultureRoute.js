const express = require('express');
const router = express.Router();
const { getCultureMarkets } = require("../Controller/CultureController");
router.get("/culture", getCultureMarkets);
module.exports = router;