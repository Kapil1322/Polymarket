const ClimateScience = require('../Models/ClimateScienceModel')
const axios = require('axios')
const cron = require("node-cron");

const https = require("https");

const httpsAgent = new https.Agent({
  family: 4 // 👈 FORCE IPV4
});


const CLIMATE_SCIENCE_MAP = {
  PANDEMICS: [
    "pandemic",
    "epidemic",
    "outbreak",
    "virus",
    "covid",
    "covid-19",
    "flu",
    "influenza",
    "measles",
    "cases",
    "hospitalization",
    "hospitalisation",
    "death"
  ],

  WEATHER: [
    "weather",
    "rain",
    "rainfall",
    "precipitation",
    "snow",
    "snowfall",
    "temperature",
    "heatwave",
    "cold wave",
    "storm",
    "forecast"
  ],

  EARTHQUAKES: [
    "earthquake",
    "aftershock",
    "seismic",
    "richter",
    "magnitude",
    "7.0",
    "6.5",
    "fault line"
  ],

  HURRICANES: [
    "hurricane",
    "cyclone",
    "typhoon",
    "category 1",
    "category 2",
    "category 3",
    "category 4",
    "category 5",
    "landfall"
  ],

  GLOBAL_TEMPERATURE: [
    "global temperature",
    "global temp",
    "warming",
    "global warming",
    "hottest",
    "coldest",
    "on record",
    "rank",
    "degrees",
    "°c"
  ],

  MEASLES: [
    "measles",
    "measles cases",
    "measles outbreak"
  ],

  NATURAL_DISASTERS: [
    "wildfire",
    "forest fire",
    "volcano",
    "eruption",
    "flood",
    "drought",
    "tsunami",
    "landslide",
    "meteor",
    "meteorite",
    "asteroid",
    "impact"
  ],

  SPACE: [
    "space",
    "nasa",
    "spacex",
    "starship",
    "rocket",
    "launch",
    "moon",
    "lunar",
    "mars",
    "orbit",
    "space mission"
  ]
};



function detectCurrency(market) {

  const text =
    (market.question || "") + " " +
    (market.title || "") + " " +
    (market.description || "") + " " +
    (market.tags?.join(" ") || "");


  const lowerText = text.toLowerCase();

  for (const [symbol, keywords] of Object.entries(CLIMATE_SCIENCE_MAP)) {
    for (const keyword of keywords) {
      const regex = new RegExp(`\\b${keyword}\\b`, "i");
      if (regex.test(lowerText)) {
        return symbol;
      }
    }
  }
  return null;
}

const CLIMATE_SCIENCE_KEYWORDS = [
  /* =====================
     CLIMATE / WEATHER
  ====================== */
  "climate",
  "temperature",
  "global temperature",
  "global temp",
  "warming",
  "global warming",
  "heatwave",
  "cold wave",
  "weather",
  "rainfall",
  "precipitation",
  "snow",
  "snowfall",
  "storm",
  "hurricane",
  "cyclone",
  "typhoon",
  "tornado",
  "flood",
  "drought",

  /* =====================
     NATURAL DISASTERS
  ====================== */
  "earthquake",
  "aftershock",
  "richter",
  "seismic",
  "volcano",
  "eruption",
  "wildfire",
  "forest fire",
  "meteor",
  "meteorite",
  "asteroid",
  "impact",
  "tsunami",
  "landslide",

  /* =====================
     PANDEMICS / DISEASE
  ====================== */
  "pandemic",
  "epidemic",
  "outbreak",
  "measles",
  "flu",
  "influenza",
  "covid",
  "covid-19",
  "virus",
  "infection",
  "cases",
  "hospitalization",
  "hospitalisation",
  "death toll",

  /* =====================
     SPACE / ASTRONOMY
  ====================== */
  "space",
  "nasa",
  "spacex",
  "starship",
  "rocket",
  "launch",
  "moon",
  "lunar",
  "mars",
  "orbit",
  "asteroid",
  "meteor strike",
  "space mission",

  /* =====================
     SCIENCE / MEASUREMENTS
  ====================== */
  "record high",
  "record low",
  "on record",
  "rank",
  "hottest",
  "coldest",
  "magnitude",
  "degrees c",
  "°c",
  "fahrenheit",
  "celsius"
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


const ClimateScienceRegex = new RegExp(
  CLIMATE_SCIENCE_KEYWORDS
    .map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|"),
  "i"
);


function isClimateScience(market) {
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
  return CLIMATE_SCIENCE_KEYWORDS.some(k => text.includes(k));
}


async function getClimateScienceDetailsHandlercheck(req, res) {
  const result = await getClimateScienceDetailsHandler({ query: {} });
  console.log(result, result.data.length, "result")
  return res.status(200).json({ success: true, data: result.data, count: result.data.length });

}
async function getClimateScienceDetailsHandler(data, res) {
  try {
    const queryData = data.query || {};
    queryData.active = true;
    queryData.closed = false;
    queryData.limit = 50;
    queryData.offset = 0;      
    queryData.order = "id";
    queryData.ascending = false;
    queryData.ascending = false;
    const API_URL = 'https://gamma-api.polymarket.com'
    const url = new URL(API_URL + "/climate-science");
    for (const key in queryData) url.searchParams.append(key, queryData[key]);

    const response = await fetch(url.toString());
    console.log(response, "=response=")
    if (!response.ok) throw new Error(`HTTP error! ${response.status}`);

    const json = await response.json();

    if (!Array.isArray(json)) {
      throw new Error("Polymarket markets response is not an array");
    }

    console.log(
      "SAMPLE TITLES:",
      json.slice(0, 5).map(m => m.title || m.question)
    );



    console.log("TOTAL MARKETS FROM POLY:", json.length);

    json.slice(0, 20).forEach((m, i) => {
      console.log(`${i + 1}.`, m.title);
    });



    const ClimateScienceMarkets = json.filter(isClimateScience);

    console.log("Climate Science MATCH COUNT:", ClimateScienceMarkets.length);
    ClimateScienceMarkets.slice(0, 5).forEach(m =>
      console.log("✔ CLIMATE-SCIENCE:", m.title || m.question)
    );

    const uniqueMarketsMap = new Map();

    for (const market of ClimateScienceMarkets) {
      const key =
        market.question?.toLowerCase().trim() ||
        market.title?.toLowerCase().trim();

      if (!key) continue;

      if (!uniqueMarketsMap.has(key)) {
        uniqueMarketsMap.set(key, market);
      }
    }

    const uniqueMarkets = [...uniqueMarketsMap.values()];




    console.log(ClimateScienceMarkets, "=============")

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


        category: "climate-science",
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
  
    const currentCount = await ClimateScience.countDocuments();
    const remaining = 50 - currentCount;

    const result = await getClimateScienceDetailsHandler({ query: {} });
    console.log(result, "result")
    if (result.success && remaining > 0) {
      const markets = result.data.slice(0, remaining);

      for (const market of markets) {

        await ClimateScience.updateOne(

          { id: market.id },

          {
            $set: {
              ...market,
              category: "climate-science"   
            }
          },
          { upsert: true }
        );



      }
      console.log(`Inserted/updated ${markets.length} markets`);
    }
  } catch (error) {
    console.error("Cron error:", error);
  }
});

const getClimateScienceMarkets = async (req, res) => {
  try {
    const markets = await ClimateScience.find({ category: "climate-science" })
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


module.exports = { getClimateScienceMarkets, getClimateScienceDetailsHandlercheck, getClimateScienceDetailsHandler }