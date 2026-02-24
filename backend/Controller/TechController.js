const Tech = require('../Models/TechModel')
const axios = require('axios')
const cron = require("node-cron");

 const TECH_MAP = {
  // Big Tech Companies
  GOOGLE: ["google", "alphabet"],
  APPLE: ["apple", "iphone", "ios", "mac"],
  MICROSOFT: ["microsoft", "windows", "azure"],
  AMAZON: ["amazon", "aws"],
  META: ["meta", "facebook", "instagram", "whatsapp"],
  TESLA: ["tesla", "elon musk"],

  // AI & Emerging Tech
  AI: ["ai", "artificial intelligence", "machine learning", "ml"],
  CHATGPT: ["chatgpt", "openai"],
  ROBOTICS: ["robot", "robotics", "automation"],
  BLOCKCHAIN: ["blockchain", "distributed ledger"],

  // Programming & Software
  JAVASCRIPT: ["javascript", "js"],
  PYTHON: ["python"],
  JAVA: ["java"],
  REACT: ["react", "reactjs"],
  NODE: ["node", "nodejs"],
  WEB_DEV: ["web development", "frontend", "backend", "full stack"],

  // Cloud & Infrastructure
  CLOUD: ["cloud", "cloud computing"],
  AWS: ["aws", "amazon web services"],
  AZURE: ["azure"],
  GCP: ["gcp", "google cloud"],

  // Cybersecurity
  CYBERSECURITY: ["cybersecurity", "cyber attack", "hacking", "data breach"],
  PRIVACY: ["privacy", "data protection", "gdpr"],

  // Hardware & Devices
  SMARTPHONE: ["smartphone", "mobile phone"],
  LAPTOP: ["laptop", "notebook"],
  CHIP: ["chip", "semiconductor", "processor"],
  GPU: ["gpu", "graphics card"],

  // Internet & Platforms
  SOCIAL_MEDIA: ["social media", "social network"],
  SEARCH: ["search engine"],
  ECOMMERCE: ["ecommerce", "online shopping"],

  // Future Tech
  VR_AR: ["vr", "ar", "virtual reality", "augmented reality"],
  METAVERSE: ["metaverse"],
  QUANTUM: ["quantum computing"],
};




function detectCurrency(market) {

  const text =
    (market.question || "") + " " +
    (market.title || "") + " " +
    (market.description || "") + " " +
    (market.tags?.join(" ") || "");


  const lowerText = text.toLowerCase();

  for (const [symbol, keywords] of Object.entries(TECH_MAP)) {
    for (const keyword of keywords) {
      const regex = new RegExp(`\\b${keyword}\\b`, "i");
      if (regex.test(lowerText)) {
        return symbol;
      }
    }
  }
  return null;
}

const TECH_KEYWORDS = [
  "tech","technology","it","information technology","digital",

  "software","hardware","application","app","platform","system","systems",

  "ai","artificial intelligence","machine learning","ml","deep learning",

  "chatgpt","openai","generative ai","llm","large language model",

  "blockchain","crypto","web3","distributed ledger",

  "cloud","cloud computing","aws","azure","gcp","google cloud",

  "programming","coding","developer","development",

  "javascript","js","python","java","react","reactjs","node","nodejs",

  "web","website","web development","frontend","backend","full stack",

  "database","db","sql","nosql","mongodb","postgres",

  "api","rest api","graphql","microservices",

  "cybersecurity","security","hacking","cyber attack","data breach","privacy",

  "server","hosting","infrastructure","devops","docker","kubernetes",

  "mobile","smartphone","android","ios","iphone",

  "chip","semiconductor","processor","cpu","gpu",

  "internet","search engine","browser",

  "social media","facebook","instagram","whatsapp","meta",

  "google","apple","microsoft","amazon","aws","tesla",

  "vr","ar","virtual reality","augmented reality","metaverse",

  "robot","robotics","automation","iot","internet of things",

  "quantum","quantum computing"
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

  return TECH_KEYWORDS.some(k =>
    text.toLowerCase().includes(k)
  );
}


const techRegex = new RegExp(
  TECH_KEYWORDS
    .map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|"),
  "i"
);


function istech(market) {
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
  return TECH_KEYWORDS.some(k => text.includes(k));
}




async function getTechDetailsHandlercheck(req, res) {
  const result = await getTechDetailsHandler({ query: {} });
  console.log(result, result.data.length, "result")
  return res.status(200).json({ success: true, data: result.data, count: result.data.length });

}
async function getTechDetailsHandler(data, res) {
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



    const TechMarkets = json.filter(istech);

    console.log("Tech MATCH COUNT:", TechMarkets.length);
    TechMarkets.slice(0, 5).forEach(m =>
      console.log("✔ TECH:", m.title || m.question)
    );

    const uniqueMarketsMap = new Map();

    for (const market of TechMarkets) {
      const key =
        market.question?.toLowerCase().trim() ||
        market.title?.toLowerCase().trim();

      if (!key) continue;

      if (!uniqueMarketsMap.has(key)) {
        uniqueMarketsMap.set(key, market);
      }
    }

    const uniqueMarkets = [...uniqueMarketsMap.values()];




    console.log(TechMarkets, "=============")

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

        category: "tech",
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
    const currentCount = await Tech.countDocuments();
    const remaining = 50 - currentCount;

    const result = await getTechDetailsHandler({ query: {} });
    console.log(result, "result")
    if (result.success && remaining > 0) {
      const markets = result.data.slice(0, remaining);

      for (const market of markets) {

        await Tech.updateOne(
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

const getTechMarkets = async (req, res) => {
  try {
    const markets = await Tech.find({ category: "tech" })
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


module.exports = { getTechMarkets, getTechDetailsHandlercheck, getTechDetailsHandler }