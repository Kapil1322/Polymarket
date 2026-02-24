const express = require('express');
const router = express.Router();
const { getWorldMarkets } = require("../Controller/WorldController");
router.get("/world", getWorldMarkets);
module.exports = router;