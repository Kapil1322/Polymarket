// const Sport = require('../Models/SportModel')
// const axios = require('axios');
// const cron = require("node-cron");

// const SPORTS_MAP = {
//   CRICKET: ["cricket", "ipl", "t20", "odi", "test"],
//   FOOTBALL: ["football", "soccer", "fifa", "uefa"],
//   BASKETBALL: ["basketball", "nba"],
//   TENNIS: ["tennis", "atp", "wta"],
//   FORMULA1: ["formula 1", "f1"],
//   HOCKEY: ["hockey"],
//   BASEBALL: ["baseball", "mlb"],
//   KABADDI: ["kabaddi", "pro kabaddi"],
//   BADMINTON: ["badminton", "bwf"],
//   ESPORTS: ["esports", "gaming","League of Legends"],
//   MMA: ["mma", "ufc", "mixed martial arts", "khabib", "khabib nurmagomedov"]
// };

// function detectCurrency(market) {
//   const text =
//     (market.title || "") + " " +
//     (market.description || "") + " " +
//     (market.events?.map(e => e.title).join(" ") || "") + " " +
//     (market.tags?.join(" ") || "");
 
//   const lowerText = text.toLowerCase();
 
//   for (const [symbol, keywords] of Object.entries(SPORTS_MAP)) {
//     for (const keyword of keywords) {
//       const regex = new RegExp(`\\b${keyword}\\b`, "i");
//       if (regex.test(lowerText)) {
//         return symbol;
//       }
//     }
//   }
//   return null;
// }
// const SPORTS_KEYWORDS = [
//   "sports","cricket","ipl","t20","odi","test","football","soccer","fifa","uefa","ufc",
//   "basketball","nba","tennis","atp","wta","formula1","f1","hockey","nhl","League of Legends",
//   "baseball","mlb","kabaddi","pkl","badminton","bwf","mma","khabib","khabib nurmagomedov"
// ];

// const sportRegex = new RegExp(`\\b(${SPORTS_KEYWORDS.join("|")})\\b`, "i");
 
// function isSport(market) {
//   const text =
//     (market.title || "") + " " +
//     (market.description || "") + " " +
//     (market.events?.map(e => e.title).join(" ") || "") + " " +
//     (market.tags?.join(" ") || "");
 
//   return sportRegex.test(text.toLowerCase());
// }
  
// async function getsportDetailsHandlercheck(req,res) {
//     const result = await getsportDetailsHandler({ query: {} }); 
//    console.log(result, result.data.length,"result")
//    return res.status(200).json({ success: true, data: result.data,count:result.data.length});

// }
// async function getsportDetailsHandler(data, res) {
//   try {
//     const queryData = data.query || {};
//     queryData.active = true;
//     queryData.closed = false;
//     queryData.limit = queryData.limit || 50;
//     queryData.order = "id";
//     queryData.ascending = false;
//     const API_URL = 'https://gamma-api.polymarket.com'
//      const url = new URL(API_URL + "/markets");
//     // const url = "https://gamma-api.polymarket.com/markets"
//     for (const key in queryData) url.searchParams.append(key, queryData[key]);
 
//     const response = await fetch(url.toString());
//     console.log(response,"=response=")
//     if (!response.ok) throw new Error(`HTTP error! ${response.status}`);
 
//     const json = await response.json();
 
//     const SportMarkets = json.filter(isSport);
//     console.log(SportMarkets,"=============")
//     // const nonCryptoMarkets = json.filter(m => !isCrypto(m)).slice(0, 10);
 
//     const finalList = [...SportMarkets];
//     const finalData = finalList.map((item) => {
//       const yesPool = item.yesPool || item.outcomes?.[0]?.totalAmount || 0;
//       const noPool = item.noPool || item.outcomes?.[1]?.totalAmount || 0;
//       const totalPool = yesPool + noPool;
// let yesPercent = "0.00";
// let noPercent  = "0.00";
// let buyYES, sellYES, buyNO, sellNO;
//       if (!item.liquidity || item.liquidity <= 0) return null;
// /* ===== CURRENT MARKET PRICE / PERCENT ===== */
// if (
//   Array.isArray(item.outcomePrices) &&
//   item.outcomePrices.length >= 2
// ) {
//   let op = item.outcomePrices;

//   // handle stringified array
//   if (typeof op[0] === "string") {
//     try {
//       op = JSON.parse(op[0]);
//     } catch {
//       op = [];
//     }
//   }

//   const yesPrice = Number(op[0]) || 0;
//   const noPrice  = Number(op[1]) || 0;

//   // BUY / SELL
//   buyYES = sellYES = (yesPrice * 100).toFixed(2);
//   buyNO  = sellNO  = (noPrice * 100).toFixed(2);

//   // CURRENT PERCENT (🔥 important)
//   yesPercent = (yesPrice * 100).toFixed(2);
//   noPercent  = (noPrice * 100).toFixed(2);

// } else {
//   /* ===== FALLBACK (bestBid / bestAsk) ===== */
//   const bestBid = Number(item.bestBid) || 0;
//   const bestAsk = Number(item.bestAsk) || 0;

//   buyYES  = (bestAsk * 100).toFixed(2);
//   sellYES = (bestBid * 100).toFixed(2);
//   buyNO   = (100 - bestBid * 100).toFixed(2);
//   sellNO  = (100 - bestAsk * 100).toFixed(2);

//   yesPercent = Math.round(bestBid * 100);
//   noPercent  = Math.round(100 - bestBid * 100);
// }


// /**console.
//  * 👇 THIS IS THE IMPORTANT PART
//  * OptionSchema match aagura options
//  */
// const options = [
//   {
//     label: "Yes",
//     percent: `${yesPercent}%`,
//   },
//   {
//     label: "No",
//     percent: `${noPercent}%`,
//   },
// ];

//       // if (!item.liquidity || item.liquidity <= 0) return null;
 
//       const currency = detectCurrency(item);
//       return {
//     id: item.id,
//   question: item.question || item.title,

//   options,

//   category: item.category || "sports",
//   img: item.image || "default.png",
//   design: item.design || "design1",

//   rewards: String(item.liquidity || "0"),
//   volume: String(item.totalVolume || "0"),

//   date: new Date(item.endDate),

//   active: item.active,
//   closed: item.closed,
//    currency,
       
//       };
//     }).filter(Boolean);

//     return { success: true, data: finalData };
//     // return res.status(200).json({ success: true, data: finalData });

//   } catch (error) {
//     console.error("Error fetching PolyMarkets:", error);
//     return { success: false, error: error.message };
//   }
// }
// cron.schedule("*/60 * * * *", async () => {
// // cron.schedule("*/5 * * * * *", async () => {
//   console.log("Fetching Polymarket…", new Date().toLocaleString());
 
//   try {
// await Sport.deleteMany({ date: { $lt: new Date() } });
 
//     await Sport.deleteMany({ closed: true });
 
//     const currentCount = await Sport.countDocuments();
//     const remaining = 50 - currentCount;
 
//     const result = await getsportDetailsHandler({ query: {} }); 
//    console.log(result,"result")
//     if (result.success && remaining > 0) {
//       const markets = result.data.slice(0, remaining);
 
//     for (const market of markets) {

// await Sport.updateOne(
//   { id: market.id },
//   { $set: market },
//   { upsert: true }
// );

// }
//       console.log(`Inserted/updated ${markets.length} markets`);
//     }
//   } catch (error) {
//     console.error("Cron error:", error);
//   }
// });

// module.exports ={getsportDetailsHandlercheck,getsportDetailsHandler}