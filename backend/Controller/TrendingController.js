const Trending = require("../Models/TrendingModel");

const GAMMA_API = "https://gamma-api.polymarket.com/markets";

function getTrendingScore(market) {
  const vol24 = Number(market.volume24hr || 0);
  const liquidity = Number(market.liquidity || 0);

  return vol24 * 5 + liquidity * 0.001;
}


function getMarketPercents(item) {
  let yesPercent = 0;
  let noPercent = 0;

  if (Array.isArray(item.outcomePrices) && item.outcomePrices.length >= 2) {
    const yes = Number(item.outcomePrices[0]);
    const no = Number(item.outcomePrices[1]);
    if (yes + no > 0) {
      yesPercent = +(yes * 100).toFixed(1);
      noPercent = +(no * 100).toFixed(1);
    }
  }

  return { yesPercent, noPercent };
}

function toNumber(val) {
  const num = Number(val);
  return Number.isFinite(num) ? num : 0;
}

async function fetchTrendingFromGamma() {
  const axios = require("axios");

  try {
    const res = await axios.get(
      `${GAMMA_API}?active=true&closed=false&limit=50`,
      {
        params: {
          active: true,
          closed: false,
          limit: 100
        },
        timeout: 25000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          "Accept": "application/json",
          "Origin": "https://polymarket.com",
          "Referer": "https://polymarket.com/",
          "Connection": "keep-alive"
        }
      }
    );
    console.log("GAMMA SUCCESS. Markets:", res.data.length);

    if (!Array.isArray(res.data)) {
      console.error("Gamma returned non-array:", res.data);
      return [];
    }

    const markets = res.data;

    console.log("TOTAL MARKETS FROM GAMMA:", markets.length);
    console.log("SAMPLE MARKET:", {
      id: markets[0]?.id,
      volume24hr: markets[0]?.volume24hr,
      liquidity: markets[0]?.liquidity
    });

    const filtered = markets.filter(m => {

      const vol24 = toNumber(m.volume24hr);
      const liq = toNumber(m.liquidity);

      return (vol24 > 10 || liq > 100);

    });
    console.log("AFTER FILTER:", filtered.length);


    filtered.sort((a, b) =>
      (toNumber(b.volume24hr) * 5 + toNumber(b.liquidity)) -
      (toNumber(a.volume24hr) * 5 + toNumber(a.liquidity))
    );

    return filtered.slice(0, 50);

  } catch (err) {
    console.error("Gamma API FAILED:", err.response?.data || err.message);
    return [];
  }
}


function formatMarket(item) {
  const { yesPercent, noPercent } = getMarketPercents(item);

  const chancePercent = Math.max(yesPercent, noPercent);
  const chanceSide = yesPercent >= noPercent ? "yes" : "no";

  return {
    id: String(item.id),
    question: item.question || item.title || "Untitled Market",
    img: item.image || "https://placehold.co/400x300",

    options: [
      { label: item.outcomes?.[0]?.title || "Yes", percent: `${yesPercent}%` },
      { label: item.outcomes?.[1]?.title || "No", percent: `${noPercent}%` },
    ],

    volume: String(toNumber(item.volume24hr)),  
    rewards: String(toNumber(item.liquidity)),  
    design: "design1",                    
    date: item.endDate ? new Date(item.endDate) : new Date(), 
    category: "trending"
  };
}

const getTrendingMarkets = async (req, res) => {
  try {
    const markets = await fetchTrendingFromGamma();
    console.log("First market sample:", markets[0]);

    const formatted = markets.map(formatMarket);

    if (!formatted.length) {
      console.log("No trending markets from Gamma");
      return res.json({ success: true, count: 0, data: [] });
    }

    await Trending.bulkWrite(
      formatted.map(m => ({
        updateOne: {
          filter: { id: m.id },
          update: { $set: m },
          upsert: true,
          runValidators: true
        }
      }))
    );

    res.json({
      success: true,
      count: formatted.length,
      data: formatted
    });

  } catch (err) {
    console.error("Trending error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

module.exports = { getTrendingMarkets, fetchTrendingFromGamma };
