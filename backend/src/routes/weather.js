const express = require('express');
const router = express.Router();

// Map of Telangana & Andhra Pradesh Agricultural Districts to exact GPS Coordinates
const DISTRICT_COORDINATES = {
  'Hyderabad, Telangana': { lat: 17.3850, lng: 78.4867, defaultTemp: 29, condition: '🌧️ Heavy Rain Expected (85%)', humidity: 84, wind: 16, rainProb: 85 },
  'Warangal, Telangana': { lat: 17.9784, lng: 79.5941, defaultTemp: 32, condition: '⛅ Partly Cloudy & Dry', humidity: 62, wind: 9, rainProb: 15 },
  'Guntur, Andhra Pradesh': { lat: 16.3067, lng: 80.4365, defaultTemp: 35, condition: '☀️ Hot & Sunny', humidity: 52, wind: 12, rainProb: 5 },
  'Vijayawada, Andhra Pradesh': { lat: 16.5062, lng: 80.6480, defaultTemp: 33, condition: '🌤️ Warm & Humid', humidity: 75, wind: 14, rainProb: 40 },
  'Khammam, Telangana': { lat: 17.2473, lng: 80.1514, defaultTemp: 31, condition: '🌦️ Moderate Light Showers', humidity: 78, wind: 11, rainProb: 65 },
  'Karimnagar, Telangana': { lat: 18.4386, lng: 79.1288, defaultTemp: 30, condition: '🌤️ Clear Sky & Breezy', humidity: 58, wind: 10, rainProb: 10 },
  'Nizamabad, Telangana': { lat: 18.6725, lng: 78.0941, defaultTemp: 34, condition: '☀️ Sunny & Hot Day', humidity: 50, wind: 13, rainProb: 0 },
  'Nalgonda, Telangana': { lat: 17.0577, lng: 79.2684, defaultTemp: 33, condition: '🌤️ Scattered Clouds', humidity: 60, wind: 12, rainProb: 20 },
  'Visakhapatnam, Andhra Pradesh': { lat: 17.6868, lng: 83.2185, defaultTemp: 28, condition: '🌧️ Coastal Rain & Squall', humidity: 88, wind: 22, rainProb: 90 },
  'Kurnool, Andhra Pradesh': { lat: 15.8281, lng: 78.0373, defaultTemp: 36, condition: '🔥 Dry Heatwave Alert', humidity: 45, wind: 15, rainProb: 0 },
  'Tirupati, Andhra Pradesh': { lat: 13.6288, lng: 79.4192, defaultTemp: 32, condition: '⛅ Pleasant & Breezy', humidity: 68, wind: 14, rainProb: 25 },
  'Rajamahendravaram, AP': { lat: 16.9891, lng: 81.7835, defaultTemp: 31, condition: '🌦️ Drizzle & Humid', humidity: 82, wind: 10, rainProb: 55 }
};

// Helper: Calculate live farmer advisories dynamically from raw weather metrics
function generateAdvisoriesFromMetrics(temp, humidity, windSpeed, rainProb) {
  const advisories = [];

  if (rainProb >= 60) {
    advisories.push({
      type: 'IRRIGATION',
      severity: 'CRITICAL',
      title: '🌧️ Delay Irrigation Notice (High Rain Risk)',
      message: `Rain probability is ${rainProb}%. Postpone field irrigation to prevent waterlogging and nitrogen leaching.`
    });
    advisories.push({
      type: 'SPRAYING',
      severity: 'WARNING',
      title: '⚠️ Avoid Chemical Pesticide Spraying',
      message: `High relative humidity (${humidity}%) and incoming rain will wash away foliar sprays. Postpone until dry spell.`
    });
  } else if (rainProb < 20 && temp >= 33) {
    advisories.push({
      type: 'IRRIGATION',
      severity: 'RECOMMENDED',
      title: '💧 Early Morning Drip Irrigation Recommended',
      message: `Low rain probability (${rainProb}%) and high temperature (${temp}°C). Irrigate early morning (5:30 AM – 8:00 AM) to maximize root absorption.`
    });
    advisories.push({
      type: 'HEAT',
      severity: 'WARNING',
      title: '☀️ Midday Heat Stress Advisory',
      message: `Peak temperature reaching ${temp}°C. Protect young vegetable and cotton saplings with mulching.`
    });
  } else {
    advisories.push({
      type: 'SPRAYING',
      severity: 'OPTIMAL',
      title: '✨ Optimal Window for Foliar & Drone Spraying',
      message: `Favorable wind (${windSpeed} km/h) and moderate humidity (${humidity}%). Excellent weather for pesticide and liquid fertilizer spraying.`
    });
    advisories.push({
      type: 'IRRIGATION',
      severity: 'OPTIMAL',
      title: '🌱 Standard Crop Irrigation Schedule',
      message: `Weather conditions are balanced (${temp}°C). Maintain standard crop watering schedule.`
    });
  }

  if (humidity >= 80) {
    advisories.push({
      type: 'FUNGAL',
      severity: 'ALERT',
      title: '⚠️ Fungal Spore Multiplication Alert',
      message: `High relative humidity (${humidity}%) creates ideal conditions for Blight and Rust. Apply preventive Neem Oil (5ml/L).`
    });
  }

  return advisories;
}

// GET /api/weather/advisory — Get live weather and agricultural recommendations
router.get('/advisory', async (req, res) => {
  try {
    const { location, lat, lng } = req.query;

    const targetLocName = location || 'Hyderabad, Telangana';
    const cityData = DISTRICT_COORDINATES[targetLocName] || DISTRICT_COORDINATES['Hyderabad, Telangana'];

    let latitude = lat ? parseFloat(lat) : cityData.lat;
    let longitude = lng ? parseFloat(lng) : cityData.lng;

    try {
      // Fetch live Open-Meteo forecast API for exact lat/lng
      const omUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=relativehumidity_2m,precipitation_probability`;
      const response = await fetch(omUrl);
      const omData = await response.json();

      if (omData && omData.current_weather) {
        const cw = omData.current_weather;
        const temp = Math.round(cw.temperature);
        const windSpeed = Math.round(cw.windspeed);
        const humidity = omData.hourly?.relativehumidity_2m?.[0] || cityData.humidity;
        const rainProb = omData.hourly?.precipitation_probability?.[0] || (cw.weathercode > 50 ? 85 : cityData.rainProb);

        let conditionText = cityData.condition;
        if (cw.weathercode >= 61) conditionText = '🌧️ Rain & Heavy Showers Expected';
        else if (cw.weathercode >= 51) conditionText = '🌦️ Light Drizzle / Rain Showers';
        else if (temp >= 34) conditionText = '🔥 Hot & Dry Sunny Day';
        else if (temp >= 30) conditionText = '🌤️ Partly Cloudy & Warm';
        else conditionText = '⛅ Mild & Pleasant Weather';

        const advisories = generateAdvisoriesFromMetrics(temp, humidity, windSpeed, rainProb);

        return res.json({
          location: targetLocName,
          lat: latitude,
          lng: longitude,
          isLiveGps: !!(lat && lng),
          updatedAt: new Date().toISOString(),
          temp,
          condition: conditionText,
          humidity,
          windSpeed,
          rainProbability: rainProb,
          uvIndex: temp > 33 ? 9 : 6,
          advisories
        });
      }
    } catch (apiErr) {
      console.warn('Open-Meteo API fallback, returning district preset:', apiErr.message);
    }

    // Fallback to district preset data if API call fails
    const advisories = generateAdvisoriesFromMetrics(cityData.defaultTemp, cityData.humidity, cityData.wind, cityData.rainProb);

    res.json({
      location: targetLocName,
      lat: latitude,
      lng: longitude,
      updatedAt: new Date().toISOString(),
      temp: cityData.defaultTemp,
      condition: cityData.condition,
      humidity: cityData.humidity,
      windSpeed: cityData.wind,
      rainProbability: cityData.rainProb,
      uvIndex: cityData.defaultTemp > 33 ? 9 : 6,
      advisories
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
