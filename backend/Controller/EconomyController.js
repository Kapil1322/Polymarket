const Economy = require('../Models/EconomyModel')
const axios = require('axios')
const cron = require("node-cron");

const ECONOMY_MAP = {
  GDP: ["gdp", "gross domestic product", "economic growth"],
  INFLATION: ["inflation", "price rise", "cpi", "consumer price index"],
  DEFLATION: ["deflation", "price fall"],
  RECESSION: ["recession", "economic slowdown", "downturn"],
  INTEREST_RATE: ["interest rate", "rate hike", "rate cut"],
  CENTRAL_BANK: ["central bank", "federal reserve", "fed", "rbi", "ecb"],
  MONETARY_POLICY: ["monetary policy", "liquidity", "quantitative easing", "tightening"],
  FISCAL_POLICY: ["fiscal policy", "government spending", "public expenditure"],
  TAXATION: ["tax", "taxes", "gst", "vat", "income tax", "corporate tax"],
  UNEMPLOYMENT: ["unemployment", "jobless", "job market"],
  EMPLOYMENT: ["employment", "job growth", "hiring"],
  TRADE: ["trade", "exports", "imports", "trade deficit", "trade surplus"],
  CURRENCY: ["currency", "forex", "exchange rate", "rupee", "dollar"],
  STOCK_MARKET: ["stock market", "equity market", "shares", "sensex", "nifty", "dow jones"],
  BOND_MARKET: ["bond market", "bonds", "yield", "treasury"],
  BANKING: ["banking", "banks", "loan", "credit", "npa"],
  INVESTMENT: ["investment", "foreign investment", "fdi", "fii"],
  CONSUMPTION: ["consumption", "consumer spending", "demand"],
  MANUFACTURING: ["manufacturing", "industrial output", "factory"],
  HOUSING: ["housing", "real estate", "property market"],
};



function detectCurrency(market) {

  const text =
    (market.question || "") + " " +
    (market.title || "") + " " +
    (market.description || "") + " " +
    (market.tags?.join(" ") || "");


  const lowerText = text.toLowerCase();

  for (const [symbol, keywords] of Object.entries(ECONOMY_MAP)) {
    for (const keyword of keywords) {
      const regex = new RegExp(`\\b${keyword}\\b`, "i");
      if (regex.test(lowerText)) {
        return symbol;
      }
    }
  }
  return null;
}

const ECONOMY_KEYWORDS = [
  "economy", "economic", "gdp", "gross domestic product", "inflation", "deflation", "cpi", "consumer price index", "recession", "slowdown", "downturn",
  "interest rate", "rate hike", "rate cut", "central bank", "federal reserve", "fed", "rbi", "ecb", "monetary policy", "fiscal policy",
  "tax", "taxes", "gst", "vat", "income tax", "corporate tax", "unemployment", "jobless", "employment", "jobs", "trade", "exports", "imports", "trade deficit", "trade surplus",
  "currency", "forex", "exchange rate", "rupee", "dollar", "stock market", "equity", "shares", "sensex", "nifty", "dow jones",
  "bond", "bonds", "yield", "treasury", "bank", "banking", "loan", "credit", "npa", "investment", "investments", "fdi", "fii",
  "consumer spending", "demand", "consumption", "manufacturing", "industrial output", "housing", "real estate", "property"
];


// 🚫 Crypto / Finance keywords (explicit exclusion)
const CRYPTO_KEYWORDS = [
  "bitcoin", "btc",
  "ethereum", "eth",
  "solana",
  "crypto",
  "token",
  "airdrop",
  "staking",
  "defi",
  "on-chain"
];

function isCrypto(market) {
  const text =
    (market.title || "") + " " +
    (market.description || "") + " " +
    (market.tags?.join(" ") || "");

  return ECONOMY_KEYWORDS.some(k =>
    text.toLowerCase().includes(k)
  );
}


const economyRegex = new RegExp(
  ECONOMY_KEYWORDS
    .map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|"),
  "i"
);


function iseconomy(market) {
  const text = (
    (market.question || "") + " " +
    (market.title || "") + " " +
    (market.description || "") + " " +
    (market.tags?.join(" ") || "")
  ).toLowerCase();

  // 🚫 HARD EXCLUDE finance / crypto
  if (/(btc|eth|crypto|bitcoin|token|nasdaq|dow|s&p|yield|treasury|stock price)/i.test(text)) {
    return false;
  }

  // 🚫 HARD EXCLUDE sports
  if (/(nba|nfl|fifa|mlb|nhl|match|vs|odds|spread|handicap)/i.test(text)) {
    return false;
  }

  // 🚫 HARD EXCLUDE hardcore politics (but allow celebrities)
  if (/(senate|congress|parliament|election results|vote count)/i.test(text)) {
    return false;
  }

  // ✅ CULTURE if ANY keyword matches
  return ECONOMY_KEYWORDS.some(k => text.includes(k));
}




async function getEconomyDetailsHandlercheck(req, res) {
  const result = await getEconomyDetailsHandler({ query: {} });
  console.log(result, result.data.length, "result")
  return res.status(200).json({ success: true, data: result.data, count: result.data.length });

}
async function getEconomyDetailsHandler(data, res) {
  try {
    const queryData = data.query || {};
    queryData.active = true;
    queryData.closed = false;
    queryData.limit = queryData.limit || 50;
    queryData.order = "id";
    queryData.ascending = false;
    const API_URL = 'https://gamma-api.polymarket.com'
    const url = new URL(API_URL + "/markets");
    for (const key in queryData) url.searchParams.append(key, queryData[key]);

    const response = await fetch(url.toString());
    console.log(response, "=response=")
    if (!response.ok) throw new Error(`HTTP error! ${response.status}`);

    const json = await response.json();

    console.log("TOTAL MARKETS FROM POLY:", json.length);

    json.slice(0, 20).forEach((m, i) => {
      console.log(`${i + 1}.`, m.title);
    });



    const EconomyMarkets = json.filter(iseconomy);

    console.log("Economy MATCH COUNT:", EconomyMarkets.length);
    EconomyMarkets.slice(0, 5).forEach(m =>
      console.log("✔ ECONOMY:", m.title || m.question)
    );

    const uniqueMarketsMap = new Map();

    for (const market of EconomyMarkets) {
      const key =
        market.question?.toLowerCase().trim() ||
        market.title?.toLowerCase().trim();

      if (!key) continue;

      if (!uniqueMarketsMap.has(key)) {
        uniqueMarketsMap.set(key, market);
      }
    }

    const uniqueMarkets = [...uniqueMarketsMap.values()];




    console.log(EconomyMarkets, "=============")

    const finalList = uniqueMarkets;

    function getRawVolume(item) {
      const candidates = [
        item.volumeUsd,        
        item.volume24hrUsd,    
        item.liquidityNum,     
        item.liquidity,
      ];

      for (const v of candidates) {
        const num = Number(v);
        if (Number.isFinite(num) && num > 0) {
          return num;
        }
      }

      return 0;
    }

    const finalData = finalList.map((item) => {
      const yesPool = item.yesPool || item.outcomes?.[0]?.totalAmount || 0;
      const noPool = item.noPool || item.outcomes?.[1]?.totalAmount || 0;
      const totalPool = yesPool + noPool;

      let buyYES, sellYES, buyNO, sellNO;


      let yesPercent = 0;
      let noPercent = 0;

      /* ===== 1️⃣ Binary YES / NO ===== */
      if (Array.isArray(item.outcomePrices) && item.outcomePrices.length >= 2) {
        const yes = Number(item.outcomePrices[0]);
        const no = Number(item.outcomePrices[1]);

        if (yes + no > 0) {
          yesPercent = +(yes * 100).toFixed(1);
          noPercent = +(no * 100).toFixed(1);
        }
      }

      /* ===== 2️⃣ Multi-outcome (Sports / Spotify / Oscars) ===== */
      else if (Array.isArray(item.outcomes) && item.outcomes.length >= 2) {
        const prices = item.outcomes.map(o => Number(o.price) || 0);
        const sum = prices.reduce((a, b) => a + b, 0);

        if (sum > 0) {
          yesPercent = +((prices[0] / sum) * 100).toFixed(1);
          noPercent = +((prices[1] / sum) * 100).toFixed(1);
        }
      }

      /* ===== 3️⃣ Order book fallback ===== */
      else if (item.bestBid != null) {
        yesPercent = +(item.bestBid * 100).toFixed(1);
        noPercent = +(100 - yesPercent).toFixed(1);
      }

      let chancePercent = 0;
      let chanceSide = "yes";

      if (yesPercent > noPercent) {
        chancePercent = yesPercent;
        chanceSide = "yes";
      } else if (noPercent > yesPercent) {
        chancePercent = noPercent;
        chanceSide = "no";
      } else {
        chancePercent = 50;
        chanceSide = "tie";
      }



      const rawVolume = getRawVolume(item);

      const options = [
        {
          label: item.outcomes?.[0]?.title || "Yes",
          percent: `${yesPercent}%`,
        },
        {
          label: item.outcomes?.[1]?.title || "No",
          percent: `${noPercent}%`,
        },
      ];

      const chance = `${Math.max(
        Number(yesPercent),
        Number(noPercent)
      )}%`;




      const currency = detectCurrency(item);
      return {
        id: item.id,
        question: item.question || item.title,

        options,
        chance: chancePercent,
        chanceSide: chanceSide,


        category: "economy",
        img: item.image || "default.png",
        design: item.design || "design1",

        rewards: String(item.liquidity || "0"),
        volume: rawVolume,

        date: new Date(item.endDate),

        active: item.active,
        closed: item.closed,
        currency,


      };
    }).filter(Boolean);

    return { success: true, data: finalData };

  } catch (error) {
    console.error("Error fetching PolyMarkets:", error);
    return { success: false, error: error.message };
  }
}

cron.schedule("*/60 * * * *", async () => {
  console.log("Fetching Polymarket…", new Date().toLocaleString());

  try {

    const currentCount = await Economy.countDocuments();
    const remaining = 50 - currentCount;

    const result = await getEconomyDetailsHandler({ query: {} });
    console.log(result, "result")
    if (result.success && remaining > 0) {
      const markets = result.data.slice(0, remaining);

      for (const market of markets) {

        await Economy.updateOne(
          {
            question: market.question.trim().toLowerCase()
          },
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

const getEconomyMarkets = async (req, res) => {
  try {
    const markets = await Economy.find({ category: "economy" })
      .sort({ date: -1 })
      .limit(50);

    res.status(200).json({
      success: true,
      data: markets,
      count: markets.length
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};


module.exports = { getEconomyMarkets, getEconomyDetailsHandlercheck, getEconomyDetailsHandler }