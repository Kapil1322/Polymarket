const express = require('express');
const router = express.Router();
const { getTechMarkets } = require("../Controller/TechController");
router.get("/tech", getTechMarkets);
module.exports = router;