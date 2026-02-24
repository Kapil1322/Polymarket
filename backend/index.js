const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cryptoRoutes = require('./Route/CryptoRoute');
const financeRoutes = require('./Route/FinanceRoute')
const politicsRoutes = require('./Route/PoliticsRoute')
const techRoutes = require('./Route/TechRoute')
const trendingRoutes = require('./Route/TrendingRoute')
const breakRoutes = require('./Route/BreakRoute')
const electionRoutes = require('./Route/ElectionRoute')
const worldRoutes = require('./Route/WorldRoute')
const geopoliticsRoutes = require('./Route/GeopoliticsRoute')
const economyRoutes = require('./Route/EconomyRoute')
const mentionsRoutes = require('./Route/MentionsRoute')
const sportRoutes = require('./Route/SportRoute')
const cultureRoutes = require('./Route/CultureRoute')
const climateScienceRoutes = require('./Route/ClimateScienceRoute')

require('./Cron/CryptoCron')
const app = express();
app.use(express.json());

app.use((req, res, next) => {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "0");
  next();
});


const whitelist = [
  "http://localhost:3000",
  "http://127.0.0.1:3000",
   "http://localhost:3001",      
  "http://127.0.0.1:3001", 
  "https://gamma-api.polymarket.com"
];
const corsOptions = {
  origin: function (origin, callback) {
    console.log("Origin:", origin);

    if (!origin) {
      return callback(null, true);
    }

    if (whitelist.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  }
};

app.use(cors(corsOptions));
app.use('/api', cryptoRoutes);
app.use('/api',financeRoutes);
app.use('/api',politicsRoutes);
app.use('/api',trendingRoutes);
app.use('/api',techRoutes)
app.use('/api',breakRoutes);
app.use('/api',electionRoutes);
app.use('/api',worldRoutes);
app.use('/api',geopoliticsRoutes);
app.use('/api',economyRoutes);
app.use('/api',mentionsRoutes);
app.use('/api',sportRoutes);
app.use('/api',cultureRoutes);
app.use('/api', climateScienceRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'CORS setup working!' });
});

mongoose.connect('mongodb+srv://kapiler2k24_db_user:Kapilmona1322%40@cluster0.nfkjbxp.mongodb.net/New')
.then(() => {
  console.log('MongoDB connected');
  app.listen(5000, () => console.log('Server running on port 5000'));
})
.catch(err => console.log(err));
