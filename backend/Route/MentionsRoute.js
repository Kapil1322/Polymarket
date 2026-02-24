const express = require('express');
const router = express.Router();
const { getMentionMarkets } = require("../Controller/MentionsController");
router.get("/mention", getMentionMarkets);
module.exports = router;