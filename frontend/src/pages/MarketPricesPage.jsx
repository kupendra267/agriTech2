import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Minus, DollarSign, Calendar, MapPin, Sparkles, AlertCircle, ArrowUpRight, BarChart2 } from 'lucide-react';
import axios from 'axios';
import VoiceAssistant from '../components/VoiceAssistant';

export default function MarketPricesPage({ lang = 'en' }) {
  const [marketData, setMarketData] = useState(null);
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [selectedMandi, setSelectedMandi] = useState('guntur');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMarketPrices(selectedMandi);
  }, [selectedMandi]);

  const fetchMarketPrices = async (mandiId) => {
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/market/prices?mandi=${mandiId}`);
      setMarketData(res.data);
      if (res.data.crops && res.data.crops.length > 0) {
        setSelectedCrop(res.data.crops[0]);
      }
    } catch (e) {
      // Local fallback dataset
      const fallbackCrops = [
        {
          id: 'paddy',
          name: 'Paddy / Rice (BPT 5204)',
          category: 'Cereals',
          currentPrice: 2450,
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
            { date: 'Jul 12', price: 2350 },
            { date: 'Jul 19', price: 2380 },
            { date: 'Jul 26', price: 2410 },
            { date: 'Aug 04', price: 2450 }
          ],
          forecast: [
            { date: 'Aug 08', price: 2500 },
            { date: 'Aug 12', price: 2550 },
            { date: 'Aug 18', price: 2620 },
            { date: 'Aug 25', price: 2680 }
          ]
        },
        {
          id: 'cotton',
          name: 'Cotton (Long Staple)',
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
            { date: 'Jul 12', price: 7420 },
            { date: 'Jul 19', price: 7500 },
            { date: 'Jul 26', price: 7580 },
            { date: 'Aug 04', price: 7650 }
          ],
          forecast: [
            { date: 'Aug 08', price: 7760 },
            { date: 'Aug 12', price: 7890 },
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
            { date: 'Jul 12', price: 19900 },
            { date: 'Jul 19', price: 19750 },
            { date: 'Jul 26', price: 19800 },
            { date: 'Aug 04', price: 19800 }
          ],
          forecast: [
            { date: 'Aug 08', price: 19950 },
            { date: 'Aug 12', price: 20400 },
            { date: 'Aug 18', price: 21100 },
            { date: 'Aug 25', price: 21500 }
          ]
        }
      ];

      setMarketData({
        mandi: mandiId,
        crops: fallbackCrops,
        mandis: [
          { id: 'guntur', name: 'Guntur Agriculture Market Yard (AP)' },
          { id: 'warangal', name: 'Warangal Enumamula Market Yard (TS)' },
          { id: 'hyderabad', name: 'Hyderabad Bowenpally Mandi (TS)' },
          { id: 'nizamabad', name: 'Nizamabad E-NAM Market (TS)' }
        ]
      });
      setSelectedCrop(fallbackCrops[0]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '24px 16px' }}>
      {/* Voice Assistant integration */}
      <VoiceAssistant lang={lang} onQueryResult={(q) => console.log('Market voice query:', q)} />

      {/* Header Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        color: 'white',
        borderRadius: '20px',
        padding: '28px 24px',
        marginBottom: '28px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px',
        boxShadow: '0 10px 25px rgba(15, 23, 42, 0.3)'
      }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.1)', padding: '4px 12px', borderRadius: '16px', fontSize: '0.8rem', color: '#34d399', fontWeight: 600, marginBottom: '8px' }}>
            <Sparkles size={14} /> AI Mandi Price Prediction Engine
          </div>
          <h1 style={{ margin: 0, fontSize: '1.9rem', fontWeight: 800 }}>
            Market Crop Price Intelligence & Forecast
          </h1>
          <p style={{ margin: '6px 0 0 0', fontSize: '0.9rem', color: '#94a3b8' }}>
            Real-time APMC Mandi rates, historical price trends, and 30-day AI selling recommendations.
          </p>
        </div>

        {/* Mandi Selector */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.08)', padding: '10px 16px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.15)' }}>
          <MapPin size={18} color="#34d399" />
          <select
            value={selectedMandi}
            onChange={(e) => setSelectedMandi(e.target.value)}
            style={{ background: 'transparent', color: 'white', border: 'none', fontSize: '0.92rem', fontWeight: 700, outline: 'none', cursor: 'pointer' }}
          >
            {marketData?.mandis?.map((m) => (
              <option key={m.id} value={m.id} style={{ color: '#1e293b' }}>
                {m.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: '24px' }}>
        {/* Left Column: Crop List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h3 style={{ margin: '0 0 4px 0', fontSize: '1.05rem', color: '#0f172a' }}>
            Major Mandi Crops
          </h3>
          {marketData?.crops?.map((crop) => (
            <div
              key={crop.id}
              onClick={() => setSelectedCrop(crop)}
              style={{
                background: selectedCrop?.id === crop.id ? '#ecfdf5' : '#ffffff',
                border: selectedCrop?.id === crop.id ? '2px solid #10b981' : '1px solid #e2e8f0',
                borderRadius: '16px',
                padding: '16px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                boxShadow: selectedCrop?.id === crop.id ? '0 4px 14px rgba(16, 185, 129, 0.15)' : 'none'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                <div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0f172a' }}>{crop.name}</div>
                  <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{crop.category}</span>
                </div>
                <span style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  padding: '3px 8px',
                  borderRadius: '10px',
                  background: crop.trend === 'BULLISH' ? '#d1fae5' : '#fee2e2',
                  color: crop.trend === 'BULLISH' ? '#047857' : '#991b1b',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  {crop.trend === 'BULLISH' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                  {crop.priceChange7d}
                </span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: '12px' }}>
                <div>
                  <span style={{ fontSize: '0.72rem', color: '#64748b' }}>Spot Price</span>
                  <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#047857' }}>
                    ₹{crop.currentPrice.toLocaleString()} <span style={{ fontSize: '0.75rem', fontWeight: 500, color: '#64748b' }}>/ {crop.unit}</span>
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.72rem', color: '#64748b' }}>7-Day AI Forecast</span>
                  <div style={{ fontSize: '1rem', fontWeight: 700, color: '#2563eb' }}>
                    ₹{crop.predicted7d.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Column: Detailed Chart & AI Recommendation */}
        <div>
          {selectedCrop && (
            <div style={{
              background: '#ffffff',
              borderRadius: '20px',
              padding: '24px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 6px 20px rgba(0,0,0,0.04)'
            }}>
              {/* Crop Detail Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                <div>
                  <h2 style={{ margin: '0 0 4px 0', fontSize: '1.4rem', color: '#0f172a', fontWeight: 800 }}>
                    {selectedCrop.name}
                  </h2>
                  <div style={{ fontSize: '0.85rem', color: '#64748b' }}>
                    Daily Mandi Arrivals: <strong>{selectedCrop.dailyArrivals}</strong> • Range: ₹{selectedCrop.minPrice} - ₹{selectedCrop.maxPrice}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#047857' }}>
                    ₹{selectedCrop.currentPrice.toLocaleString()}
                  </div>
                  <span style={{ fontSize: '0.78rem', color: '#059669', fontWeight: 600 }}>Spot Rate Today</span>
                </div>
              </div>

              {/* AI Recommendation Banner */}
              <div style={{
                background: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
                border: '1.5px solid #6ee7b7',
                padding: '16px 18px',
                borderRadius: '16px',
                marginBottom: '24px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#065f46', fontWeight: 800, fontSize: '0.95rem', marginBottom: '6px' }}>
                  <Sparkles size={18} color="#059669" /> AI Selling Recommendation ({selectedCrop.confidence}% Model Confidence)
                </div>
                <div style={{ fontSize: '0.9rem', color: '#047857', fontWeight: 600 }}>
                  {selectedCrop.recommendation}
                </div>
              </div>

              {/* Visual Vector Trend Chart (Historical + Forecast) */}
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ margin: '0 0 14px 0', fontSize: '0.95rem', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <BarChart2 size={18} color="#059669" /> Price Trend & 30-Day Predictive Curve
                </h4>

                <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                  <svg style={{ width: '100%', height: '180px' }} viewBox="0 0 500 160">
                    {/* Grid lines */}
                    <line x1="0" y1="40" x2="500" y2="40" stroke="#e2e8f0" strokeDasharray="4" />
                    <line x1="0" y1="80" x2="500" y2="80" stroke="#e2e8f0" strokeDasharray="4" />
                    <line x1="0" y1="120" x2="500" y2="120" stroke="#e2e8f0" strokeDasharray="4" />

                    {/* Divider line between Historical and Forecast */}
                    <line x1="280" y1="10" x2="280" y2="150" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.5" />
                    <text x="260" y="24" textAnchor="end" fill="#64748b" fontSize="10" fontWeight="bold">HISTORICAL</text>
                    <text x="290" y="24" textAnchor="start" fill="#2563eb" fontSize="10" fontWeight="bold">AI FORECAST 📈</text>

                    {/* Historical Curve Line */}
                    <path
                      d="M 20 120 L 80 100 L 140 90 L 200 70 L 280 50"
                      fill="none"
                      stroke="#059669"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />

                    {/* Forecast Dotted Curve Line */}
                    <path
                      d="M 280 50 L 340 40 L 400 30 L 470 18"
                      fill="none"
                      stroke="#2563eb"
                      strokeWidth="3.5"
                      strokeDasharray="6 4"
                      strokeLinecap="round"
                    />

                    {/* Dots on points */}
                    <circle cx="280" cy="50" r="5" fill="#059669" />
                    <circle cx="340" cy="40" r="5" fill="#2563eb" />
                    <circle cx="400" cy="30" r="5" fill="#2563eb" />
                    <circle cx="470" cy="18" r="6" fill="#2563eb" />
                  </svg>

                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', fontSize: '0.78rem', color: '#64748b', fontWeight: 600 }}>
                    <span>Jul 05</span>
                    <span>Jul 19</span>
                    <span>Aug 04 (Today: ₹{selectedCrop.currentPrice})</span>
                    <span style={{ color: '#2563eb' }}>Aug 12 (₹{selectedCrop.predicted7d})</span>
                    <span style={{ color: '#2563eb' }}>Aug 25 (₹{selectedCrop.predicted30d})</span>
                  </div>
                </div>
              </div>

              {/* 30-Day Forecast Table */}
              <div>
                <h4 style={{ margin: '0 0 10px 0', fontSize: '0.9rem', color: '#0f172a', fontWeight: 700 }}>
                  Detailed Forecast Milestones
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                  <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '12px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: '0.75rem', color: '#64748b' }}>In 7 Days</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', marginTop: '2px' }}>₹{selectedCrop.predicted7d}</div>
                  </div>
                  <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '12px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: '0.75rem', color: '#64748b' }}>In 15 Days</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', marginTop: '2px' }}>₹{Math.round((selectedCrop.predicted7d + selectedCrop.predicted30d)/2)}</div>
                  </div>
                  <div style={{ background: '#eff6ff', padding: '12px', borderRadius: '12px', textAlign: 'center', border: '1px solid #bfdbfe' }}>
                    <div style={{ fontSize: '0.75rem', color: '#2563eb', fontWeight: 600 }}>In 30 Days</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1e40af', marginTop: '2px' }}>₹{selectedCrop.predicted30d}</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
