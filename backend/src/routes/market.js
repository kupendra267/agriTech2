const express = require('express');
const router = express.Router();

const MARKET_DATA = {
  crops: [
    {
      id: 'paddy',
      name: 'Paddy / Rice (BPT 5204 / Sona Masoori)',
      category: 'Cereals',
      currentPrice: 2450, // ₹ per Quintal
      unit: 'Quintal',
      priceChange7d: '+3.8%',
      trend: 'BULLISH',
      predicted7d: 2540,
      predicted30d: 2680,
      recommendation: 'HOLD — Expected 5-8% price surge in 10 days due to export demand',
      confidence: 93,
      minPrice: 2200,
      maxPrice: 2750,
      dailyArrivals: '12,450 Quintals',
      historical: [
        { date: 'Jul 05', price: 2320 },
        { date: 'Jul 10', price: 2350 },
        { date: 'Jul 15', price: 2340 },
        { date: 'Jul 20', price: 2380 },
        { date: 'Jul 25', price: 2410 },
        { date: 'Jul 30', price: 2430 },
        { date: 'Aug 04', price: 2450 }
      ],
      forecast: [
        { date: 'Aug 06', price: 2470 },
        { date: 'Aug 08', price: 2500 },
        { date: 'Aug 10', price: 2530 },
        { date: 'Aug 12', price: 2550 },
        { date: 'Aug 14', price: 2580 },
        { date: 'Aug 18', price: 2620 },
        { date: 'Aug 25', price: 2680 }
      ]
    },
    {
      id: 'cotton',
      name: 'Cotton (Long Staple / Kapas)',
      category: 'Fiber',
      currentPrice: 7650,
      unit: 'Quintal',
      priceChange7d: '+1.5%',
      trend: 'BULLISH',
      predicted7d: 7890,
      predicted30d: 8250,
      recommendation: 'SELL PORTION — Good spot rates; hold remaining 40% for late harvest premium',
      confidence: 89,
      minPrice: 6900,
      maxPrice: 8400,
      dailyArrivals: '8,200 Quintals',
      historical: [
        { date: 'Jul 05', price: 7300 },
        { date: 'Jul 10', price: 7380 },
        { date: 'Jul 15', price: 7420 },
        { date: 'Jul 20', price: 7500 },
        { date: 'Jul 25', price: 7580 },
        { date: 'Jul 30', price: 7610 },
        { date: 'Aug 04', price: 7650 }
      ],
      forecast: [
        { date: 'Aug 06', price: 7700 },
        { date: 'Aug 08', price: 7760 },
        { date: 'Aug 10', price: 7820 },
        { date: 'Aug 12', price: 7890 },
        { date: 'Aug 14', price: 7950 },
        { date: 'Aug 18', price: 8100 },
        { date: 'Aug 25', price: 8250 }
      ]
    },
    {
      id: 'chilli',
      name: 'Red Chilli (Teja Variety)',
      category: 'Spices',
      currentPrice: 19800,
      unit: 'Quintal',
      priceChange7d: '-0.8%',
      trend: 'STABLE',
      predicted7d: 20100,
      predicted30d: 21500,
      recommendation: 'HOLD — Cold storage stocks decreasing, demand spiking next month',
      confidence: 91,
      minPrice: 18200,
      maxPrice: 22000,
      dailyArrivals: '15,600 Quintals',
      historical: [
        { date: 'Jul 05', price: 20200 },
        { date: 'Jul 10', price: 20000 },
        { date: 'Jul 15', price: 19900 },
        { date: 'Jul 20', price: 19750 },
        { date: 'Jul 25', price: 19800 },
        { date: 'Jul 30', price: 19850 },
        { date: 'Aug 04', price: 19800 }
      ],
      forecast: [
        { date: 'Aug 06', price: 19880 },
        { date: 'Aug 08', price: 19950 },
        { date: 'Aug 10', price: 20100 },
        { date: 'Aug 12', price: 20400 },
        { date: 'Aug 14', price: 20750 },
        { date: 'Aug 18', price: 21100 },
        { date: 'Aug 25', price: 21500 }
      ]
    },
    {
      id: 'turmeric',
      name: 'Turmeric (Finger / Nizamabad)',
      category: 'Spices',
      currentPrice: 14200,
      unit: 'Quintal',
      priceChange7d: '+4.2%',
      trend: 'BULLISH',
      predicted7d: 14950,
      predicted30d: 16100,
      recommendation: 'STRONG BUY / HOLD — Sowing acreage lower by 12%; prices expected to rally',
      confidence: 95,
      minPrice: 12500,
      maxPrice: 16500,
      dailyArrivals: '6,400 Quintals',
      historical: [
        { date: 'Jul 05', price: 13200 },
        { date: 'Jul 10', price: 13400 },
        { date: 'Jul 15', price: 13600 },
        { date: 'Jul 20', price: 13850 },
        { date: 'Jul 25', price: 14000 },
        { date: 'Jul 30', price: 14100 },
        { date: 'Aug 04', price: 14200 }
      ],
      forecast: [
        { date: 'Aug 06', price: 14400 },
        { date: 'Aug 08', price: 14650 },
        { date: 'Aug 10', price: 14950 },
        { date: 'Aug 12', price: 15200 },
        { date: 'Aug 14', price: 15500 },
        { date: 'Aug 18', price: 15800 },
        { date: 'Aug 25', price: 16100 }
      ]
    },
    {
      id: 'maize',
      name: 'Maize / Corn (Yellow Feed)',
      category: 'Coarse Grains',
      currentPrice: 2180,
      unit: 'Quintal',
      priceChange7d: '+0.5%',
      trend: 'STABLE',
      predicted7d: 2210,
      predicted30d: 2290,
      recommendation: 'SELL — Steady poultry feed demand; prices stable at MSP + 5%',
      confidence: 88,
      minPrice: 1950,
      maxPrice: 2350,
      dailyArrivals: '9,800 Quintals',
      historical: [
        { date: 'Jul 05', price: 2140 },
        { date: 'Jul 10', price: 2150 },
        { date: 'Jul 15', price: 2160 },
        { date: 'Jul 20', price: 2170 },
        { date: 'Jul 25', price: 2175 },
        { date: 'Jul 30', price: 2170 },
        { date: 'Aug 04', price: 2180 }
      ],
      forecast: [
        { date: 'Aug 06', price: 2190 },
        { date: 'Aug 08', price: 2200 },
        { date: 'Aug 10', price: 2210 },
        { date: 'Aug 12', price: 2230 },
        { date: 'Aug 14', price: 2250 },
        { date: 'Aug 18', price: 2270 },
        { date: 'Aug 25', price: 2290 }
      ]
    }
  ],
  mandis: [
    { id: 'guntur', name: 'Guntur Agriculture Market Yard (AP)', state: 'Andhra Pradesh' },
    { id: 'warangal', name: 'Warangal Enumamula Market Yard (TS)', state: 'Telangana' },
    { id: 'hyderabad', name: 'Hyderabad Bowenpally Mandi (TS)', state: 'Telangana' },
    { id: 'nizamabad', name: 'Nizamabad E-NAM Market (TS)', state: 'Telangana' },
    { id: 'vijayawada', name: 'Vijayawada Wholesale Market (AP)', state: 'Andhra Pradesh' }
  ]
};

// GET /api/market/prices — Fetch crop market prices and predictions
router.get('/prices', (req, res) => {
  const { mandi, cropId } = req.query;

  let crops = MARKET_DATA.crops;
  if (cropId) {
    crops = crops.filter(c => c.id === cropId);
  }

  res.json({
    mandi: mandi || 'guntur',
    timestamp: new Date().toISOString(),
    crops,
    mandis: MARKET_DATA.mandis
  });
});

module.exports = router;
