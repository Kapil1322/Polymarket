const express = require('express');
const router = express.Router();
const {getbreakMarketsDetailsHandler,getbreakMarketsDetailsHandlercheck} = require('../Controller/BreakingController')
router.get('/breaking',getbreakMarketsDetailsHandlercheck)
module.exports = router;