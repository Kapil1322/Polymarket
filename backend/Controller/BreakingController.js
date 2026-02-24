
const Breaking = require('../Models/BreakingModel');
const axios = require('axios');
const cron = require("node-cron");
const BREAKING_MAP = {
  NATURAL_DISASTERS: ["earthquake", "flood", "hurricane", "tsunami", "tornado", "wildfire", "storm"],
  ACCIDENTS: ["accident", "crash", "fire", "explosion", "collision", "derailment"],
  POLICE_CRIME: ["crime", "robbery", "shooting", "murder", "arrest", "police", "law enforcement"],
  TERRORISM: ["terror attack", "terrorism", "bombing", "hostage", "militant", "attack"],
  HEALTH: ["pandemic", "outbreak", "epidemic", "virus", "disease", "health emergency", "covid"],
  TRANSPORT: ["flight delay", "train delay", "airport closure", "traffic jam", "road closure"],
  ECONOMY: ["stock crash", "market crash", "inflation", "recession", "bankruptcy", "financial crisis"],
  POLITICS: ["scandal", "resignation", "impeachment", "protest", "demonstration", "policy change"],
  TECHNOLOGY: ["cyberattack", "data breach", "hacking", "tech outage", "ransomware"],
  SPORTS: ["injury", "match cancellation", "disqualification", "scandal", "tournament delay"],
  WEATHER: ["heatwave", "coldwave", "storm warning", "flood warning", "weather alert"],
  FIRES: ["forest fire", "building fire", "wildfire", "fire outbreak"],
  MISC: ["breaking news", "alert", "urgent", "emergency", "live update"],
};

function detectCurrency(market) {
  const text =
    (market.title || "") + " " +
    (market.description || "") + " " +
    (market.events?.map(e => e.title).join(" ") || "") + " " +
    (market.tags?.join(" ") || "");
 
  const lowerText = text.toLowerCase();
 
  for (const [symbol, keywords] of Object.entries(BREAKING_MAP)) {
    for (const keyword of keywords) {
      const regex = new RegExp(`\\b${keyword}\\b`, "i");
      if (regex.test(lowerText)) {
        return symbol;
      }
    }
  }
  return null;
}
const BREAKING_KEYWORDS = [
  "breaking", "alert", "urgent", "live update", "news", "emergency",
  "earthquake", "flood", "hurricane", "tsunami", "storm", "tornado", "wildfire",
  "accident", "crash", "collision", "explosion", "fire", "derailment",
  "crime", "robbery", "shooting", "murder", "arrest", "police",
  "terror attack", "terrorism", "bombing", "hostage", "militant", "attack",
  "pandemic", "outbreak", "epidemic", "virus", "disease", "health emergency", "covid",
  "flight delay", "train delay", "airport closure", "traffic jam", "road closure",
  "stock crash", "market crash", "inflation", "recession", "bankruptcy", "financial crisis",
  "scandal", "resignation", "impeachment", "protest", "demonstration", "policy change",
  "cyberattack", "data breach", "hacking", "tech outage", "ransomware",
  "injury", "match cancellation", "disqualification", "tournament delay",
  "heatwave", "coldwave", "storm warning", "flood warning", "weather alert",
  "forest fire", "building fire", "wildfire", "fire outbreak"
];


const breakRegex = new RegExp(`\\b(${BREAKING_KEYWORDS.join("|")})\\b`, "i");
 
function isBreak(market) {
  const text =
    (market.title || "") + " " +
    (market.description || "") + " " +
    (market.events?.map(e => e.title).join(" ") || "") + " " +
    (market.tags?.join(" ") || "");
 
  return breakRegex.test(text.toLowerCase());
}
  async function getbreakMarketsDetailsHandlercheck(req,res) {
      const result = await getbreakMarketsDetailsHandler({ query: {} }); 
     console.log(result, result.data.length,"result")
     return res.status(200).json({ success: true, data: result.data,count:result.data.length});
  
  }async function getbreakMarketsDetailsHandler(data, res) {
    try {
      const queryData = data.query || {};
      queryData.active = true;
      queryData.closed = false;
      queryData.limit = queryData.limit || 50;
      queryData.order = "id";
      queryData.ascending = false;
      const API_URL = 'https://gamma-api.polymarket.com'
       const url = new URL(API_URL + "/markets");
      // const url = "https://gamma-api.polymarket.com/markets"
      for (const key in queryData) url.searchParams.append(key, queryData[key]);
   
      const response = await fetch(url.toString());
      console.log(response,"=response=")
      if (!response.ok) throw new Error(`HTTP error! ${response.status}`);
   
      const json = await response.json();
   
      const BreakingMarkets = json.filter(isBreak);
      console.log(BreakingMarkets,"=====breaking========")
      // const nonCryptoMarkets = json.filter(m => !isCrypto(m)).slice(0, 10);
   
      const finalList = [...BreakingMarkets];
      const finalData = finalList.map((item) => {
        const yesPool = item.yesPool || item.outcomes?.[0]?.totalAmount || 0;
        const noPool = item.noPool || item.outcomes?.[1]?.totalAmount || 0;
        const totalPool = yesPool + noPool;
  let yesPercent = "0.00";
  let noPercent  = "0.00";
  let buyYES, sellYES, buyNO, sellNO;
        if (!item.liquidity || item.liquidity <= 0) return null;
  /* ===== CURRENT MARKET PRICE / PERCENT ===== */
  if (
    Array.isArray(item.outcomePrices) &&
    item.outcomePrices.length >= 2
  ) {
    let op = item.outcomePrices;
  
    // handle stringified array
    if (typeof op[0] === "string") {
      try {
        op = JSON.parse(op[0]);
      } catch {
        op = [];
      }
    }
  
    const yesPrice = Number(op[0]) || 0;
    const noPrice  = Number(op[1]) || 0;
  
    // BUY / SELL
    buyYES = sellYES = (yesPrice * 100).toFixed(2);
    buyNO  = sellNO  = (noPrice * 100).toFixed(2);
  
    // CURRENT PERCENT (🔥 important)
    yesPercent = (yesPrice * 100).toFixed(2);
    noPercent  = (noPrice * 100).toFixed(2);
  
  } else {
    /* ===== FALLBACK (bestBid / bestAsk) ===== */
    const bestBid = Number(item.bestBid) || 0;
    const bestAsk = Number(item.bestAsk) || 0;
  
    buyYES  = (bestAsk * 100).toFixed(2);
    sellYES = (bestBid * 100).toFixed(2);
    buyNO   = (100 - bestBid * 100).toFixed(2);
    sellNO  = (100 - bestAsk * 100).toFixed(2);
  
    yesPercent = Math.round(bestBid * 100);
    noPercent  = Math.round(100 - bestBid * 100);
  }
  
  
  /**console.
   * 👇 THIS IS THE IMPORTANT PART
   * OptionSchema match aagura options
   */
  const options = [
    {
      label: "Yes",
      percent: `${yesPercent}%`,
    },
    {
      label: "No",
      percent: `${noPercent}%`,
    },
  ];
  
        // if (!item.liquidity || item.liquidity <= 0) return null;
   
        const currency = detectCurrency(item);
        return {
      id: item.id,
    question: item.question || item.title,
  
    options,
  
    category: item.category || "Breaking",
    img: item.image || "default.png",
    design: item.design || "design1",
  
    rewards: String(item.liquidity || "0"),
    volume: String(item.totalVolume || "0"),
  
    date: new Date(item.endDate),
  
    active: item.active,
    closed: item.closed,
     currency,
         
        };
      }).filter(Boolean);
  
      return { success: true, data: finalData };
      // return res.status(200).json({ success: true, data: finalData });
  
    } catch (error) {
      console.error("Error fetching PolyMarkets:", error);
      return { success: false, error: error.message };
    }
  }

  cron.schedule("*/60 * * * *", async () => {
  // cron.schedule("*/5 * * * * *", async () => {
    console.log("Fetching Polymarket…", new Date().toLocaleString());
   
    try {
  await Breaking.deleteMany({ date: { $lt: new Date() } });
   
      await Breaking.deleteMany({ closed: true });
   
      const currentCount = await Breaking.countDocuments();
      const remaining = 50 - currentCount;
   
      const result = await getbreakMarketsDetailsHandler({ query: {} }); 
     console.log(result,"result")
      if (result.success && remaining > 0) {
        const markets = result.data.slice(0, remaining);
   
      for (const market of markets) {
  
  await Breaking.updateOne(
    { id: market.id },
    { $set: market },
    { upsert: true }
  );
  
  }
        console.log(`Inserted/updated ${markets.length} markets`);
      }
    } catch (error) {
      console.error("Cron error:", error);
    }
  });

  module.exports ={getbreakMarketsDetailsHandler,getbreakMarketsDetailsHandlercheck}