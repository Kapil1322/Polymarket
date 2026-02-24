const Mentions = require('../Models/MentionsModel')
const axios = require('axios')
const cron = require("node-cron");

const MENTION_MAP = {
  // =====================
  // PEOPLE & POLITICS
  // =====================
  TRUMP: ["trump", "donald trump"],
  BIDEN: ["biden", "joe biden"],
  JD_VANCE: ["jd vance", "j.d. vance", "vance"],
  POWELL: ["powell", "jerome powell", "fed chair"],
  JOE_ROGAN: ["joe rogan", "rogan"],
  ALEX_HONNOLD: ["alex honnold"],

  // =====================
  // ECONOMY & MACRO
  // =====================
  INFLATION: ["inflation"],
  INTEREST_RATES: ["interest rate", "rates"],
  TREASURY: ["treasury", "treasury yield", "10-year"],
  TARIFFS: ["tariff", "tariffs"],
  SHUTDOWN: ["shutdown", "government shutdown"],
  ECONOMY: ["economy", "economic", "recession"],

  // =====================
  // COMPANIES & EARNINGS
  // =====================
  GOOGLE: ["google", "googl", "alphabet"],
  PAYPAL: ["paypal", "pypl"],
  EA: ["ea", "electronic arts"],
  RYANAIR: ["ryanair"],
  META: ["meta", "facebook"],
  APPLE: ["apple", "aapl"],
  NVIDIA: ["nvidia", "nvda"],

  // =====================
  // MEDIA & PODCASTS
  // =====================
  JOE_ROGAN_EXPERIENCE: [
    "joe rogan experience",
    "jre",
    "rogan podcast"
  ],
  ALL_IN_PODCAST: [
    "all-in",
    "all in podcast",
    "all-in podcast"
  ],
  PRESS_CONFERENCE: [
    "press conference",
    "press conf"
  ],
  EARNINGS_CALL: [
    "earnings call",
    "earnings",
    "earnings report"
  ],

  // =====================
  // GEOPOLITICS & PLACES
  // =====================
  USA: ["america", "american", "us", "u.s."],
  CHINA: ["china", "chinese"],
  EUROPE: ["europe", "european", "european commission"],
  VENEZUELA: ["venezuela"],
  IOWA: ["iowa"],

  // =====================
  // PHRASES & LANGUAGE
  // =====================
  NUMERIC_PHRASES: [
    "million",
    "billion",
    "trillion"
  ],
  PROFANITY: [
    "fuck",
    "fucking",
    "fucked"
  ]
};


function detectCurrency(market) {

  const text =
    (market.question || "") + " " +
    (market.title || "") + " " +
    (market.description || "") + " " +
    (market.tags?.join(" ") || "");


  const lowerText = text.toLowerCase();

  for (const [symbol, keywords] of Object.entries(MENTION_MAP)) {
    for (const keyword of keywords) {
      const regex = new RegExp(`\\b${keyword}\\b`, "i");
      if (regex.test(lowerText)) {
        return symbol;
      }
    }
  }
  return null;
}

const MENTION_KEYWORDS = [
  // people
  "trump", "donald trump", "biden", "joe biden", "jd vance", "j.d. vance",
  "powell", "jerome powell", "joe rogan", "alex honnold",

  // economy
  "inflation", "interest rate", "rates", "treasury", "treasury yield",
  "10-year", "tariff", "tariffs", "shutdown", "government shutdown",
  "economy", "economic", "recession",

  // companies
  "google", "googl", "alphabet", "paypal", "pypl", "ea", "electronic arts",
  "ryanair", "meta", "facebook", "apple", "aapl", "nvidia", "nvda",

  // media
  "joe rogan experience", "jre", "rogan podcast",
  "all-in", "all in podcast", "all-in podcast",
  "press conference", "earnings call", "earnings",

  // places
  "america", "american", "us", "u.s.", "china", "chinese",
  "europe", "european", "european commission", "venezuela", "iowa",

  // phrases
  "million", "billion", "trillion",
  "fuck", "fucking", "fucked"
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

  return CRYPTO_KEYWORDS.some(k =>
    text.toLowerCase().includes(k)
  );
}


const mentionRegex = new RegExp(
  MENTION_KEYWORDS
    .map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|"),
  "i"
);


function ismention(market) {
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
  return MENTION_KEYWORDS.some(k => text.includes(k));
}




async function getMentionDetailsHandlercheck(req, res) {
  const result = await getMentionDetailsHandler({ query: {} });
  console.log(result, result.data?.length || 0, "result")

  return res.status(200).json({
    success: result.success,
    data: result.data || [],
    count: result.data?.length || 0
  });

}
async function getMentionDetailsHandler(data, res) {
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



    const MentionMarkets = json.filter(ismention);

    console.log("Mention MATCH COUNT:", MentionMarkets.length);
    MentionMarkets.slice(0, 5).forEach(m =>
      console.log("✔ Mentions:", m.title || m.question)
    );

    const uniqueMarketsMap = new Map();

    for (const market of MentionMarkets) {
      const key =
        market.question?.toLowerCase().trim() ||
        market.title?.toLowerCase().trim();

      if (!key) continue;

      if (!uniqueMarketsMap.has(key)) {
        uniqueMarketsMap.set(key, market);
      }
    }

    const uniqueMarkets = [...uniqueMarketsMap.values()];




    console.log(MentionMarkets, "=============")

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

        category: "Mentions",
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
    const currentCount = await Mentions.countDocuments();
    const remaining = 50 - currentCount;

    const result = await getMentionDetailsHandler({ query: {} });
    console.log(result, "result")
    if (result.success && remaining > 0) {
      const markets = result.data.slice(0, remaining);

      for (const market of markets) {

        await Mentions.updateOne(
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


const getMentionMarkets = async (req, res) => {
  try {
    const markets = await Mentions.find({ category: "mentions" })
      .sort({ date: -1 })
      .limit(50);

    res.status(200).json({
      success: true,
      data: markets,
      count: markets.length
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      data: [],
      count: 0,
      error: err.message
    });
  }
};



module.exports = { getMentionMarkets, getMentionDetailsHandlercheck, getMentionDetailsHandler }