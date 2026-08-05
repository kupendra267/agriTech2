const express = require('express');
const router = express.Router();

const WEATHER_LOCATIONS = {
  'Hyderabad, Telangana': {
    temp: 29,
    condition: 'Thunderstorm Expected in 18 hrs',
    icon: 'rain',
    humidity: 84,
    windSpeed: 16,
    rainProbability: 85,
    uvIndex: 4,
    advisories: [
      {
        type: 'IRRIGATION',
        severity: 'CRITICAL',
        title: 'Delay Irrigation Notice',
        message: 'Heavy rain (25-35mm) forecast within 24 hours. Postpone field irrigation to prevent waterlogging and fertilizer runoff.'
      },
      {
        type: 'SPRAYING',
        severity: 'WARNING',
        title: 'Avoid Chemical Spraying',
        message: 'Relative humidity >80% and impending rain will wash off foliar pesticide sprays. Best window: Post-rain dry spell.'
      },
      {
        type: 'FUNGAL',
        severity: 'ALERT',
        title: 'Fungal Infection Risk',
        message: 'Elevated humidity favours Leaf Spot and Blight spore multiplication. Prepare organic Neem Oil or copper fungicide.'
      }
    ]
  },
  'Warangal, Telangana': {
    temp: 32,
    condition: 'Partly Cloudy & Dry',
    icon: 'cloud',
    humidity: 62,
    windSpeed: 9,
    rainProbability: 15,
    uvIndex: 8,
    advisories: [
      {
        type: 'SPRAYING',
        severity: 'OPTIMAL',
        title: 'Optimal Spraying Window',
        message: 'Low wind speed (9 km/h) and moderate humidity. Excellent weather for drone pesticide and liquid fertilizer spraying (6 AM – 10 AM).'
      },
      {
        type: 'IRRIGATION',
        severity: 'RECOMMENDED',
        title: 'Morning Drip Irrigation Recommended',
        message: 'Irrigate crops in early morning (5:30 AM – 8:00 AM) to maximize water absorption and prevent midday heat stress.'
      }
    ]
  },
  'Guntur, Andhra Pradesh': {
    temp: 34,
    condition: 'Hot & Sunny',
    icon: 'sun',
    humidity: 55,
    windSpeed: 12,
    rainProbability: 5,
    uvIndex: 9,
    advisories: [
      {
        type: 'HEAT',
        severity: 'WARNING',
        title: 'High Heatwave Advisory',
        message: 'Peak temperature reaching 34°C with high UV index. Provide light evening irrigation for young chilli and vegetable saplings.'
      }
    ]
  }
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
  } else if (rainProb < 20 && temp > 32) {
    advisories.push({
      type: 'IRRIGATION',
      severity: 'RECOMMENDED',
      title: '💧 Early Morning Drip Irrigation Recommended',
      message: `Low rain probability (${rainProb}%) and high temp (${temp}°C). Irrigate early morning (5:30 AM – 8 AM) to avoid heat stress.`
    });
  }

  if (windSpeed > 15) {
    advisories.push({
      type: 'SPRAYING',
      severity: 'WARNING',
      title: '💨 High Wind Warning for Drone/Field Spraying',
      message: `Wind speed is ${windSpeed} km/h (>15 km/h limit). Avoid pesticide spraying today due to high spray drift.`
    });
  } else if (humidity < 80 && rainProb < 30) {
    advisories.push({
      type: 'SPRAYING',
      severity: 'OPTIMAL',
      title: '✨ Optimal Window for Foliar & Drone Spraying',
      message: `Favorable wind (${windSpeed} km/h) and moderate humidity (${humidity}%). Excellent conditions for crop spraying.`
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

    // Check if coordinates were passed from live GPS
    if (lat && lng) {
      try {
        const latitude = parseFloat(lat);
        const longitude = parseFloat(lng);
        const omUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=relativehumidity_2m,precipitation_probability`;

        const response = await fetch(omUrl);
        const omData = await response.json();
        const cw = omData.current_weather;
        const temp = Math.round(cw.temperature);
        const windSpeed = Math.round(cw.windspeed);
        const humidity = omData.hourly?.relativehumidity_2m?.[0] || 72;
        const rainProb = omData.hourly?.precipitation_probability?.[0] || (cw.weathercode > 50 ? 80 : 15);

        const conditionText = cw.weathercode > 50 ? 'Rain & Thunderstorm Expected' : temp > 32 ? 'Clear & Warm' : 'Partly Cloudy';
        const advisories = generateAdvisoriesFromMetrics(temp, humidity, windSpeed, rainProb);

        return res.json({
          location: location || `Live GPS (${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°)`,
          lat: latitude,
          lng: longitude,
          isLiveGps: true,
          updatedAt: new Date().toISOString(),
          temp,
          condition: conditionText,
          humidity,
          windSpeed,
          rainProbability: rainProb,
          uvIndex: 7,
          advisories
        });
      } catch (apiErr) {
        console.warn('Open-Meteo API fallback:', apiErr.message);
      }
    }

    const locKey = location && WEATHER_LOCATIONS[location] ? location : 'Hyderabad, Telangana';
    const weather = WEATHER_LOCATIONS[locKey] || WEATHER_LOCATIONS['Hyderabad, Telangana'];

    res.json({
      location: locKey,
      updatedAt: new Date().toISOString(),
      ...weather
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
