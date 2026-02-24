const cron = require("node-cron");
const { getPolyMarketsDetailsHandler } = require("../Controller/CryptoController");
const { fetchfinancedata, getfinanceDetailsHandler } = require('../Controller/FinanceController')
const { getpoliticsDetailsHandler } = require('../Controller/PoliticsController')
const { gettechDetailsHandler } = require('../Controller/TechController')
const Crypto = require("../Models/CryptoModel");
const Finance = require('../Models/FinanceModel');
const { gettrendingDetailsHandler } = require("../Controller/TrendingController");
const { getbreakMarketsDetailsHandler } = require("../Controller/BreakingController");
const { getelectionDetailsHandler } = require("../Controller/ElectionController");
const { getworldDetailsHandler } = require("../Controller/WorldController");
const { getgeopoliticsDetailsHandler } = require("../Controller/GeopoliticsController");
const { geteconomyDetailsHandler } = require("../Controller/EconomyController");
const { getsportDetailsHandler } = require("../Controller/SportController");
const { getCultureDetailsHandler } = require("../Controller/CultureController");
const { getmentionsDetailsHandler } = require("../Controller/MentionsController");
const { getClimateScienceDetailsHandler } = require("../Controller/ClimateScienceController");


const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
cron.schedule("0 0 * * *",
  async () => {
    console.log("Midnight cron started");

    try {
      await getPolyMarketsDetailsHandler();
      console.log("Midnight crypto cron completed");
      await sleep(2000);

      await getClimateScienceDetailsHandler()
      console.log("Midnight Climate-Science cron completed")
      await sleep(2000);

      await getCultureDetailsHandler()
      console.log("Midnight Culture cron completed")
      await sleep(2000);

      await getfinanceDetailsHandler()
      console.log("Midnight Finance cron completed")
      await sleep(2000);

      await getpoliticsDetailsHandler()
      console.log("Midnight politics cron completed")
      await sleep(2000);

      await gettechDetailsHandler()
      console.log("Midnight tech cron completed")
      await sleep(2000);

      await gettrendingDetailsHandler()
      console.log("Midnight trending cron completed")
      await sleep(2000);

      await getbreakMarketsDetailsHandler()
      console.log("Midnight trending cron completed")
      await sleep(2000);

      await getelectionDetailsHandler()
      console.log("Midnight election cron completed")
      await sleep(2000);

      await getworldDetailsHandler()
      console.log("Midnight world cron completed")
      await sleep(2000);

      await getgeopoliticsDetailsHandler()
      console.log("Midnight geopolitics cron completed")
      await sleep(2000);

      await geteconomyDetailsHandler()
      console.log("Midnight economy cron completed")
      await sleep(2000);

      await getmentionsDetailsHandler()
      console.log("Midnight mentions cron completed")
      await sleep(2000);

      await getsportDetailsHandler()
      console.log("Midnight sport cron completed")
      await sleep(2000);

    } catch (error) {
      console.error("Cron failed", error);
    }
  },
  {
    timezone: "Asia/Kolkata"
  }
);
