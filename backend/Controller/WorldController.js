const World = require('../Models/WorldModel')
const axios = require('axios')
const cron = require("node-cron");

 const WORLD_MAP= {
  POLITICS: ["government", "politics", "leadership", "president", "prime minister", "minister", "cabinet", "parliament", "congress", "policy"],
  ELECTIONS: ["election", "vote", "referendum", "campaign", "polls", "ballot", "democracy", "candidate", "primaries"],
  CONFLICTS: ["war", "conflict", "invasion", "ceasefire", "peace treaty", "military", "armed forces", "attack", "defense", "siege"],
  ECONOMY: ["economy", "gdp", "inflation", "recession", "stock market", "currency", "central bank", "federal reserve", "trade deficit"],
  TRADE: ["trade", "tariffs", "import", "export", "wto", "free trade", "sanctions", "customs", "commerce", "investment"],
  CLIMATE: ["climate", "global warming", "co2", "environment", "sustainability", "renewable energy", "carbon emissions", "deforestation", "pollution"],
  ENERGY: ["energy", "oil", "gas", "nuclear", "coal", "renewables", "opec", "electricity", "fossil fuels", "hydropower"],
  HUMAN_RIGHTS: ["human rights", "freedom", "activism", "protest", "equality", "minorities", "civil liberties", "democracy", "justice"],
  TECHNOLOGY: ["technology", "ai", "semiconductors", "5g", "innovation", "cybersecurity", "internet", "robotics", "digital", "automation"],
  TERRORISM: ["terrorism", "terrorist", "isis", "al qaeda", "attack", "extremism", "bombing", "hostage", "insurgency"],
  HEALTH: ["health", "pandemic", "virus", "disease", "covid", "vaccination", "epidemic", "public health", "healthcare"],
  INTERNATIONAL_ORGS: ["un", "nato", "eu", "world bank", "imf", "wto", "red cross", "ngo", "international organization"],
  REGIONS: ["middle east", "africa", "latin america", "asia", "europe", "oceania", "north america", "south america", "caribbean"],
  PEACE: ["peace", "ceasefire", "diplomacy", "negotiation", "accord", "treaty", "mediation", "conflict resolution"],
  MIGRATION: ["refugee", "immigration", "asylum", "migrant", "border", "displacement", "resettlement"],
};



function detectCurrency(market) {

  const text =
    (market.question || "") + " " +
    (market.title || "") + " " +
    (market.description || "") + " " +
    (market.tags?.join(" ") || "");


  const lowerText = text.toLowerCase();

  for (const [symbol, keywords] of Object.entries(WORLD_MAP)) {
    for (const keyword of keywords) {
      const regex = new RegExp(`\\b${keyword}\\b`, "i");
      if (regex.test(lowerText)) {
        return symbol;
      }
    }
  }
  return null;
}

const WORLD_KEYWORDS = [
  "government","politics","leadership","president","prime minister","minister","cabinet","parliament","congress","policy",
  "election","vote","referendum","campaign","polls","ballot","democracy","candidate","primaries",
  "war","conflict","invasion","ceasefire","peace treaty","military","armed forces","attack","defense","siege",
  "economy","gdp","inflation","recession","stock market","currency","central bank","federal reserve","trade deficit",
  "trade","tariffs","import","export","wto","free trade","sanctions","customs","commerce","investment",
  "climate","global warming","co2","environment","sustainability","renewable energy","carbon emissions","deforestation","pollution",
  "energy","oil","gas","nuclear","coal","renewables","opec","electricity","fossil fuels","hydropower",
  "human rights","freedom","activism","protest","equality","minorities","civil liberties","democracy","justice",
  "technology","ai","semiconductors","5g","innovation","cybersecurity","internet","robotics","digital","automation",
  "terrorism","terrorist","isis","al qaeda","attack","extremism","bombing","hostage","insurgency",
  "health","pandemic","virus","disease","covid","vaccination","epidemic","public health","healthcare",
  "un","nato","eu","world bank","imf","wto","red cross","ngo","international organization",
  "middle east","africa","latin america","asia","europe","oceania","north america","south america","caribbean",
  "peace","ceasefire","diplomacy","negotiation","accord","treaty","mediation","conflict resolution",
  "refugee","immigration","asylum","migrant","border","displacement","resettlement"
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

  return WORLD_KEYWORDS.some(k =>
    text.toLowerCase().includes(k)
  );
}


const worldRegex = new RegExp(
  WORLD_KEYWORDS
    .map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|"),
  "i"
);


function isworld(market) {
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
  return WORLD_KEYWORDS.some(k => text.includes(k));
}




async function getWorldDetailsHandlercheck(req, res) {
  const result = await getWorldDetailsHandler({ query: {} });
  console.log(result, result.data.length, "result")
  return res.status(200).json({ success: true, data: result.data, count: result.data.length });

}
async function getWorldDetailsHandler(data, res) {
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



    const WorldMarkets = json.filter(isworld);

    console.log("World MATCH COUNT:", WorldMarkets.length);
    WorldMarkets.slice(0, 5).forEach(m =>
      console.log("✔ WORLD:", m.title || m.question)
    );

    const uniqueMarketsMap = new Map();

    for (const market of WorldMarkets) {
      const key =
        market.question?.toLowerCase().trim() ||
        market.title?.toLowerCase().trim();

      if (!key) continue;

      if (!uniqueMarketsMap.has(key)) {
        uniqueMarketsMap.set(key, market);
      }
    }

    const uniqueMarkets = [...uniqueMarketsMap.values()];




    console.log(WorldMarkets, "=============")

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

        category: "world",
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
    const currentCount = await World.countDocuments();
    const remaining = 50 - currentCount;

    const result = await getWorldDetailsHandler({ query: {} });
    console.log(result, "result")
    if (result.success && remaining > 0) {
      const markets = result.data.slice(0, remaining);

      for (const market of markets) {

        await World.updateOne(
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

const getWorldMarkets = async (req, res) => {
  try {
    const markets = await World.find({ category: "world" })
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


module.exports = { getWorldMarkets, getWorldDetailsHandlercheck, getWorldDetailsHandler }