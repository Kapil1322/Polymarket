const express = require('express');
const router = express.Router();
const { getCryptoMarkets } = require("../Controller/CryptoController");
router.get("/crypto", getCryptoMarkets);
module.exports = router;