const Outfit = require('../models/Outfit');
const fs = require('fs');
const path = require('path');

// Load AI Rules
const rulesPath = path.join(__dirname, '../../ai_model/outfitRules.json');
let outfitRules = { rules: [] };
try {
  const data = fs.readFileSync(rulesPath, 'utf8');
  outfitRules = JSON.parse(data);
} catch (err) {
  console.error("Could not load AI rules:", err);
}

// Map real weather description to our rule categories (Sunny, Snowy, Rainy, Clear)
const mapWeatherCondition = (weatherDesc) => {
  const desc = weatherDesc.toLowerCase();
  if (desc.includes('rain') || desc.includes('drizzle') || desc.includes('thunderstorm')) return 'Rainy';
  if (desc.includes('snow')) return 'Snowy';
  if (desc.includes('clear')) return 'Clear';
  return 'Sunny'; // Default or generic
};

// Map temperature Celsius to our categories (Hot, Cold, Mild)
const mapTemperature = (tempC) => {
  if (tempC >= 25) return 'Hot';
  if (tempC <= 10) return 'Cold';
  return 'Mild';
};

exports.getRecommendation = async (req, res) => {
  try {
    const { city, occasion } = req.body;
    if (!city || !occasion) return res.status(400).json({ msg: 'City and occasion are required' });

    // Fetch Weather
    const apiKey = process.env.OPENWEATHER_API_KEY;
    if (!apiKey) return res.status(500).json({ msg: 'Weather API key not configured' });

    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
    const weatherRes = await fetch(weatherUrl);
    const weatherData = await weatherRes.json();

    if (!weatherRes.ok) throw new Error(weatherData.message || 'Failed to fetch weather');

    const tempC = weatherData.main.temp;
    const weatherDesc = weatherData.weather[0].main;

    const temperatureCat = mapTemperature(tempC);
    const weatherCat = mapWeatherCondition(weatherDesc);

    // Rule-based AI Engine
    const matchedRule = outfitRules.rules.find(r => 
      r.temperature === temperatureCat && 
      r.occasion.toLowerCase() === occasion.toLowerCase()
    ) || outfitRules.rules[0]; // fallback to first rule

    res.json({
      weather: {
        tempC,
        condition: weatherDesc,
        mappedTemp: temperatureCat,
        mappedCondition: weatherCat
      },
      recommendation: matchedRule.recommendation
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.saveOutfit = async (req, res) => {
  try {
    const { name, items, temperature, weather, occasion } = req.body;
    const outfit = new Outfit({
      user: req.user.id,
      name, items, temperature, weather, occasion
    });
    await outfit.save();
    res.status(201).json(outfit);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getOutfits = async (req, res) => {
  try {
    const outfits = await Outfit.find({ user: req.user.id }).populate('items');
    res.json(outfits);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
