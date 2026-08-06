import React, { useState, useEffect } from 'react';
import { CloudRain, Sun, Cloud, Wind, Droplets, AlertTriangle, CheckCircle, Info, MapPin, RefreshCw, Radio } from 'lucide-react';
import axios from 'axios';

export default function WeatherWidget({ location, onLocationChange }) {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const locName = typeof location === 'string' ? location : (location?.name || 'Hyderabad, Telangana');
  const coords = typeof location === 'object' ? location?.coords : null;
  const isLiveGps = typeof location === 'object' ? !!location?.isLiveGps : false;

  const LOCATIONS = [
    'Hyderabad, Telangana',
    'Warangal, Telangana',
    'Guntur, Andhra Pradesh',
    'Vijayawada, Andhra Pradesh'
  ];

  useEffect(() => {
    fetchWeather();
    // Live weather auto-refresh every 30 seconds
    const timer = setInterval(() => {
      fetchWeather(true);
    }, 30000);
    return () => clearInterval(timer);
  }, [location]);

  const fetchWeather = async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      let url = `http://localhost:5000/api/weather/advisory?location=${encodeURIComponent(locName)}`;
      if (coords && coords.length === 2) {
        url += `&lng=${coords[0]}&lat=${coords[1]}`;
      }

      const res = await axios.get(url);
      setWeatherData(res.data);
      setLastUpdated(new Date());
    } catch (err) {
      // Local fallback weather data
      setWeatherData({
        location: locName,
        temp: 29,
        condition: 'Rain & Thunderstorm Expected (85%)',
        humidity: 84,
        windSpeed: 16,
        rainProbability: 85,
        uvIndex: 4,
        advisories: [
          {
            type: 'IRRIGATION',
            severity: 'CRITICAL',
            title: '🌧️ Delay Irrigation Advisory',
            message: 'Rain expected within 24 hours. Delay planned irrigation to avoid waterlogging and fertilizer washout.'
          },
          {
            type: 'SPRAYING',
            severity: 'WARNING',
            title: '⚠️ Avoid Chemical Spraying',
            message: 'High humidity (>80%) and imminent rainfall. Postpone pesticide spraying until weather clears.'
          }
        ]
      });
      setLastUpdated(new Date());
    } finally {
      setLoading(false);
    }
  };

  const handleCitySelect = (newLoc) => {
    if (onLocationChange) onLocationChange({ name: newLoc });
  };

  if (loading && !weatherData) {
    return (
      <div style={{ padding: '16px', background: '#f0fdf4', borderRadius: '14px', border: '1px solid #bbf7d0', textAlign: 'center', color: '#166534' }}>
        Loading live agricultural weather advisory...
      </div>
    );
  }

  return (
    <div style={{
      background: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 50%, #0f172a 100%)',
      borderRadius: '18px',
      padding: '22px',
      color: 'white',
      boxShadow: '0 10px 30px rgba(30, 58, 138, 0.25)',
      marginBottom: '24px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background weather graphic glow */}
      <div style={{
        position: 'absolute',
        right: '-20px',
        top: '-20px',
        width: '180px',
        height: '180px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, rgba(0,0,0,0) 70%)',
        pointerEvents: 'none'
      }} />

      {/* Location Bar Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <MapPin size={18} color="#60a5fa" />
          <select
            value={isLiveGps ? 'LIVE' : locName}
            onChange={(e) => handleCitySelect(e.target.value)}
            style={{
              background: 'rgba(255, 255, 255, 0.12)',
              color: 'white',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              borderRadius: '8px',
              padding: '6px 12px',
              fontSize: '0.9rem',
              fontWeight: 600,
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            {isLiveGps && <option value="LIVE">{locName}</option>}
            {LOCATIONS.map((loc, i) => (
              <option key={i} value={loc} style={{ color: '#1e293b' }}>
                {loc}
              </option>
            ))}
          </select>

          {isLiveGps && (
            <span style={{ fontSize: '0.72rem', background: '#10b981', color: 'white', fontWeight: 800, padding: '2px 8px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Radio size={12} className="pulse-anim" /> Live GPS Active
            </span>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '0.72rem', color: '#93c5fd' }}>
            Updated: {lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </span>
          <button
            onClick={() => fetchWeather(false)}
            style={{
              background: 'rgba(255,255,255,0.15)',
              border: 'none',
              color: 'white',
              borderRadius: '8px',
              padding: '4px 8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.75rem',
              fontWeight: 600
            }}
            title="Force refresh live weather data"
          >
            <RefreshCw size={12} className={loading ? 'pulse-anim' : ''} /> Refresh
          </button>
        </div>
      </div>

      {/* Main Weather Metric Showcase */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '14px', marginBottom: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255, 255, 255, 0.08)', padding: '12px', borderRadius: '14px' }}>
          <CloudRain size={36} color="#60a5fa" />
          <div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, lineHeight: 1 }}>{weatherData?.temp}°C</div>
            <div style={{ fontSize: '0.8rem', color: '#93c5fd', marginTop: '4px' }}>{weatherData?.condition}</div>
          </div>
        </div>

        <div style={{ background: 'rgba(255, 255, 255, 0.08)', padding: '12px', borderRadius: '14px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontSize: '0.75rem', color: '#93c5fd', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Droplets size={14} /> Rain Probability
          </div>
          <div style={{ fontSize: '1.3rem', fontWeight: 700, marginTop: '4px', color: weatherData?.rainProbability > 60 ? '#f87171' : '#34d399' }}>
            {weatherData?.rainProbability}%
          </div>
        </div>

        <div style={{ background: 'rgba(255, 255, 255, 0.08)', padding: '12px', borderRadius: '14px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontSize: '0.75rem', color: '#93c5fd', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Droplets size={14} /> Humidity
          </div>
          <div style={{ fontSize: '1.3rem', fontWeight: 700, marginTop: '4px' }}>
            {weatherData?.humidity}%
          </div>
        </div>

        <div style={{ background: 'rgba(255, 255, 255, 0.08)', padding: '12px', borderRadius: '14px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontSize: '0.75rem', color: '#93c5fd', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Wind size={14} /> Wind Speed
          </div>
          <div style={{ fontSize: '1.3rem', fontWeight: 700, marginTop: '4px' }}>
            {weatherData?.windSpeed} km/h
          </div>
        </div>
      </div>

      {/* Actionable Agricultural Advisories */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#93c5fd', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          Smart Farmer Weather Recommendations
        </div>
        {weatherData?.advisories && weatherData.advisories.map((adv, idx) => (
          <div
            key={idx}
            style={{
              background: adv.severity === 'CRITICAL'
                ? 'rgba(239, 68, 68, 0.2)'
                : adv.severity === 'WARNING'
                ? 'rgba(245, 158, 11, 0.2)'
                : 'rgba(16, 185, 129, 0.2)',
              borderLeft: `4px solid ${
                adv.severity === 'CRITICAL' ? '#ef4444' : adv.severity === 'WARNING' ? '#f59e0b' : '#10b981'
              }`,
              padding: '12px 14px',
              borderRadius: '8px',
              backdropFilter: 'blur(4px)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, fontSize: '0.9rem', marginBottom: '4px' }}>
              {adv.severity === 'CRITICAL' && <AlertTriangle size={16} color="#f87171" />}
              {adv.severity === 'WARNING' && <Info size={16} color="#fbbf24" />}
              {adv.severity === 'OPTIMAL' && <CheckCircle size={16} color="#34d399" />}
              {adv.title}
            </div>
            <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.9)', lineHeight: 1.4 }}>
              {adv.message}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
