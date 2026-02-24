const express = require('express');
const router = express.Router();
const { getClimateScienceMarkets } = require("../Controller/ClimateScienceController");
router.get("/climate-science", getClimateScienceMarkets);
module.exports = router;