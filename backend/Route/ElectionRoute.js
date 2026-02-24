const express = require('express');
const router = express.Router();
const { getElectionMarkets } = require("../Controller/ElectionController");
router.get("/election", getElectionMarkets);
module.exports = router;