
import { useState } from "react";
import "./croprec.css";

// CROP DATABASE
const crops = [
  {
    name: "Wheat",
    emoji: "🌾",
    season: "Rabi",
    soil: ["Loamy", "Clayey", "Alluvial"],
    water: "Medium",
    temperature: "15-25",
    land: ["Less than 1 acre", "1-5 acres", "More than 5 acres"],
    goal: "Food grains",
    duration: "Medium",
    ph: ["Neutral", "Alkaline"],
    fertility: ["Medium", "High"],
    irrigation: ["Canal", "Borewell", "Drip"],
    weatherTemp: ["Cool", "Moderate"],
    weatherRain: ["Low", "Medium"],
    days: "120-150 days",
    description: "A major food crop commonly grown during the Rabi season.",
    tips: "Sow in cool conditions, avoid waterlogging and provide irrigation at important growth stages."
  },
  {
    name: "Rice",
    emoji: "🌾",
    season: "Kharif",
    soil: ["Clayey", "Loamy", "Alluvial"],
    water: "High",
    temperature: "Above 25",
    land: ["1-5 acres", "More than 5 acres"],
    goal: "Food grains",
    duration: "Medium",
    ph: ["Acidic", "Neutral"],
    fertility: ["Medium", "High"],
    irrigation: ["Canal", "Borewell"],
    weatherTemp: ["Hot"],
    weatherRain: ["Medium", "High"],
    days: "120-150 days",
    description: "A major food crop that generally requires plenty of water.",
    tips: "Maintain adequate water supply, use healthy seedlings and monitor weeds regularly."
  },
  {
    name: "Maize",
    emoji: "🌽",
    season: "Kharif",
    soil: ["Loamy", "Sandy", "Alluvial"],
    water: "Medium",
    temperature: "15-25",
    land: ["Less than 1 acre", "1-5 acres", "More than 5 acres"],
    goal: "Food grains",
    duration: "Medium",
    ph: ["Neutral"],
    fertility: ["Medium", "High"],
    irrigation: ["Canal", "Borewell", "Drip"],
    weatherTemp: ["Moderate", "Hot"],
    weatherRain: ["Low", "Medium"],
    days: "90-120 days",
    description: "A versatile crop used for food, animal feed and industry.",
    tips: "Plant in well-drained soil and provide balanced nutrients and timely irrigation."
  },
  {
    name: "Mustard",
    emoji: "🌼",
    season: "Rabi",
    soil: ["Loamy", "Sandy", "Alluvial"],
    water: "Low",
    temperature: "15-25",
    land: ["Less than 1 acre", "1-5 acres", "More than 5 acres"],
    goal: "Oilseeds",
    duration: "Medium",
    ph: ["Neutral", "Alkaline"],
    fertility: ["Low", "Medium", "High"],
    irrigation: ["Rainwater", "Canal", "Borewell"],
    weatherTemp: ["Cool", "Moderate"],
    weatherRain: ["Low"],
    days: "100-140 days",
    description: "An important oilseed crop grown during the cooler season.",
    tips: "Avoid excessive irrigation and monitor the crop for aphids during flowering."
  },
  {
    name: "Cotton",
    emoji: "☁️",
    season: "Kharif",
    soil: ["Black", "Loamy"],
    water: "Medium",
    temperature: "Above 25",
    land: ["1-5 acres", "More than 5 acres"],
    goal: "Cash crops",
    duration: "Long",
    ph: ["Neutral", "Alkaline"],
    fertility: ["Medium", "High"],
    irrigation: ["Canal", "Borewell", "Drip"],
    weatherTemp: ["Hot"],
    weatherRain: ["Low", "Medium"],
    days: "150-180 days",
    description: "A major cash crop used by the textile industry.",
    tips: "Use well-drained soil, avoid excessive moisture and regularly monitor pest attacks."
  },
  {
    name: "Potato",
    emoji: "🥔",
    season: "Rabi",
    soil: ["Loamy", "Sandy"],
    water: "Medium",
    temperature: "15-25",
    land: ["Less than 1 acre", "1-5 acres", "More than 5 acres"],
    goal: "Vegetables",
    duration: "Short",
    ph: ["Acidic", "Neutral"],
    fertility: ["Medium", "High"],
    irrigation: ["Canal", "Borewell", "Drip"],
    weatherTemp: ["Cool", "Moderate"],
    weatherRain: ["Low", "Medium"],
    days: "80-120 days",
    description: "A popular vegetable crop that grows well in cool conditions.",
    tips: "Use healthy seed tubers, maintain loose soil and avoid waterlogging."
  },
  {
    name: "Barley",
    emoji: "🌾",
    season: "Rabi",
    soil: ["Loamy", "Sandy", "Alluvial"],
    water: "Low",
    temperature: "Below 15",
    land: ["Less than 1 acre", "1-5 acres", "More than 5 acres"],
    goal: "Food grains",
    duration: "Medium",
    ph: ["Neutral", "Alkaline"],
    fertility: ["Low", "Medium"],
    irrigation: ["Rainwater", "Canal", "Borewell"],
    weatherTemp: ["Cool"],
    weatherRain: ["Low", "Medium"],
    days: "110-130 days",
    description: "A cereal crop suitable for cool growing conditions.",
    tips: "Sow during the cool season and avoid excess irrigation."
  },
  {
    name: "Bajra",
    emoji: "🌿",
    season: "Kharif",
    soil: ["Sandy", "Black", "Red"],
    water: "Very Low",
    temperature: "Above 25",
    land: ["Less than 1 acre", "1-5 acres", "More than 5 acres"],
    goal: "Food grains",
    duration: "Short",
    ph: ["Neutral", "Alkaline"],
    fertility: ["Low", "Medium"],
    irrigation: ["Rainwater", "Drip"],
    weatherTemp: ["Hot"],
    weatherRain: ["Low", "Medium"],
    days: "75-90 days",
    description: "A drought-tolerant millet crop that needs relatively little water.",
    tips: "Choose a well-drained field and avoid waterlogging. It can tolerate dry conditions."
  },
  {
    name: "Soybean",
    emoji: "🫘",
    season: "Kharif",
    soil: ["Black", "Loamy", "Red"],
    water: "Medium",
    temperature: "15-25",
    land: ["1-5 acres", "More than 5 acres"],
    goal: "Oilseeds",
    duration: "Medium",
    ph: ["Neutral"],
    fertility: ["Medium", "High"],
    irrigation: ["Rainwater", "Canal", "Borewell"],
    weatherTemp: ["Moderate", "Hot"],
    weatherRain: ["Medium"],
    days: "90-120 days",
    description: "An important oilseed and protein-rich crop.",
    tips: "Use good-quality seeds, ensure proper drainage and avoid water stagnation."
  },
  {
    name: "Groundnut",
    emoji: "🥜",
    season: "Kharif",
    soil: ["Sandy", "Loamy", "Red"],
    water: "Low",
    temperature: "Above 25",
    land: ["Less than 1 acre", "1-5 acres", "More than 5 acres"],
    goal: "Oilseeds",
    duration: "Medium",
    ph: ["Neutral", "Acidic"],
    fertility: ["Low", "Medium", "High"],
    irrigation: ["Rainwater", "Drip", "Borewell"],
    weatherTemp: ["Hot"],
    weatherRain: ["Low", "Medium"],
    days: "100-130 days",
    description: "An oilseed crop that grows well in loose, well-drained soil.",
    tips: "Use loose soil for proper pod development and avoid excess water."
  },
  {
    name: "Tomato",
    emoji: "🍅",
    season: "Zaid",
    soil: ["Loamy", "Sandy", "Alluvial"],
    water: "Medium",
    temperature: "15-25",
    land: ["Less than 1 acre", "1-5 acres"],
    goal: "Vegetables",
    duration: "Short",
    ph: ["Acidic", "Neutral"],
    fertility: ["Medium", "High"],
    irrigation: ["Drip", "Borewell", "Canal"],
    weatherTemp: ["Moderate"],
    weatherRain: ["Low", "Medium"],
    days: "90-120 days",
    description: "A popular vegetable crop that needs regular watering.",
    tips: "Provide support to plants, water regularly and monitor for pests and diseases."
  },
  {
    name: "Sugarcane",
    emoji: "🎋",
    season: "Kharif",
    soil: ["Loamy", "Clayey", "Alluvial"],
    water: "High",
    temperature: "Above 25",
    land: ["1-5 acres", "More than 5 acres"],
    goal: "Cash crops",
    duration: "Long",
    ph: ["Neutral", "Alkaline"],
    fertility: ["Medium", "High"],
    irrigation: ["Canal", "Borewell", "Drip"],
    weatherTemp: ["Hot"],
    weatherRain: ["Medium", "High"],
    days: "10-18 months",
    description: "A commercial crop used for sugar production.",
    tips: "Use healthy planting material and ensure adequate water and nutrient supply."
  }
];

const initialForm = {
  season: "",
  soil: "",
  water: "",
  temperature: "",
  land: "",
  goal: "",
  duration: "",
  ph: "",
  fertility: "",
  irrigation: ""
};

function CropRecommendation() {
  const [form, setForm] = useState(initialForm);
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState("");

  // PAGINATION STATES
  const [currentPage, setCurrentPage] = useState(1);

  const cropsPerPage = 3;
  const totalPages = Math.ceil(crops.length / cropsPerPage);

  const startIndex = (currentPage - 1) * cropsPerPage;

  const displayedCrops = crops.slice(
    startIndex,
    startIndex + cropsPerPage
  );

  // HANDLE FORM INPUTS
  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  // FETCH LIVE WEATHER
  async function handleWeather() {
    if (!city.trim()) {
      setWeatherError("Please enter a city name.");
      return;
    }

    setWeatherLoading(true);
    setWeatherError("");
    setWeather(null);
    setResults(null);

    try {
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city.trim())}&count=1&language=en&format=json`
      );

      if (!geoResponse.ok) {
        throw new Error("Unable to search for this location.");
      }

      const geoData = await geoResponse.json();

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error("City not found. Please check the city name.");
      }

      const place = geoData.results[0];

      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,precipitation&daily=precipitation_probability_max&timezone=auto&forecast_days=1`
      );

      if (!weatherResponse.ok) {
        throw new Error("Unable to fetch weather information.");
      }

      const weatherData = await weatherResponse.json();

      const temperature = weatherData.current.temperature_2m;
      const rain = weatherData.daily.precipitation_probability_max[0] ?? 0;

      let weatherTemp;

      if (temperature < 15) {
        weatherTemp = "Cool";
      } else if (temperature <= 25) {
        weatherTemp = "Moderate";
      } else {
        weatherTemp = "Hot";
      }

      let weatherRain;

      if (rain <= 30) {
        weatherRain = "Low";
      } else if (rain <= 60) {
        weatherRain = "Medium";
      } else {
        weatherRain = "High";
      }

      setWeather({
        city: place.name,
        country: place.country,
        temperature,
        rain,
        weatherTemp,
        weatherRain
      });

    } catch (err) {
      setWeatherError(err.message || "Weather could not be loaded.");
    } finally {
      setWeatherLoading(false);
    }
  }

  // CALCULATE CROP MATCHING SCORES
  function getMatchingCrops() {
    return crops
      .map((crop) => {
        let score = 0;
        let matched = [];

        if (crop.season === form.season) {
          score++;
          matched.push("Season");
        }

        if (crop.soil.includes(form.soil)) {
          score++;
          matched.push("Soil");
        }

        if (crop.water === form.water) {
          score++;
          matched.push("Water");
        }

        if (crop.temperature === form.temperature) {
          score++;
          matched.push("Temperature");
        }

        if (crop.land.includes(form.land)) {
          score++;
          matched.push("Land size");
        }

        if (crop.goal === form.goal) {
          score++;
          matched.push("Farming goal");
        }

        if (crop.duration === form.duration) {
          score++;
          matched.push("Duration");
        }

        if (crop.ph.includes(form.ph)) {
          score++;
          matched.push("Soil pH");
        }

        if (crop.fertility.includes(form.fertility)) {
          score++;
          matched.push("Soil fertility");
        }

        if (crop.irrigation.includes(form.irrigation)) {
          score++;
          matched.push("Irrigation");
        }

        if (weather) {
          if (crop.weatherTemp.includes(weather.weatherTemp)) {
            score++;
            matched.push("Weather temperature");
          }

          if (crop.weatherRain.includes(weather.weatherRain)) {
            score++;
            matched.push("Rain probability");
          }
        }

        const totalConditions = weather ? 12 : 10;

        const percentage = Math.round(
          (score / totalConditions) * 100
        );

        return {
          ...crop,
          score: percentage,
          matchedConditions: matched,
          totalMatched: score
        };
      })
      .filter((crop) => crop.score > 0)
      .sort((a, b) => b.score - a.score);
  }

  // SUBMIT FORM
  function handleSubmit(e) {
    e.preventDefault();

    if (Object.values(form).some((value) => value === "")) {
      setError("Please answer all 10 questions.");
      setResults(null);
      return;
    }

    const matchingCrops = getMatchingCrops();

    setResults(matchingCrops);
    setError("");
  }

  // RESET FORM
  function resetForm() {
    setForm(initialForm);
    setResults(null);
    setError("");
    setCity("");
    setWeather(null);
    setWeatherError("");
    setCurrentPage(1);
  }

  return (
    <div className="crop-page">

      <header className="crop-header">
        <span className="crop-badge">
          🌱 FARMORBIT AGRICULTURE
        </span>

        <h1>Crop Recommendation</h1>

        <p>
          Find suitable crops based on your farming conditions.
        </p>
      </header>

      {/* FARM DETAILS FORM */}
      <section className="crop-form-section">

        <h2>🌿 Tell Us About Your Farm</h2>

        <p>
          Answer these questions to find matching crops.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="crop-form-grid">

            <div className="crop-field">
              <label>1. Farming Season</label>
              <select name="season" value={form.season} onChange={handleChange}>
                <option value="">Select season</option>
                <option value="Kharif">Kharif</option>
                <option value="Rabi">Rabi</option>
                <option value="Zaid">Zaid</option>
              </select>
            </div>

            <div className="crop-field">
              <label>2. Soil Type</label>
              <select name="soil" value={form.soil} onChange={handleChange}>
                <option value="">Select soil</option>
                <option value="Loamy">Loamy</option>
                <option value="Clayey">Clayey</option>
                <option value="Sandy">Sandy</option>
                <option value="Black">Black</option>
                <option value="Alluvial">Alluvial</option>
                <option value="Red">Red</option>
              </select>
            </div>

            <div className="crop-field">
              <label>3. Water Availability</label>
              <select name="water" value={form.water} onChange={handleChange}>
                <option value="">Select availability</option>
                <option value="Very Low">Very Low</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div className="crop-field">
              <label>4. Temperature</label>
              <select name="temperature" value={form.temperature} onChange={handleChange}>
                <option value="">Select temperature</option>
                <option value="Below 15">Below 15°C</option>
                <option value="15-25">15–25°C</option>
                <option value="Above 25">Above 25°C</option>
              </select>
            </div>

            <div className="crop-field">
              <label>5. Land Size</label>
              <select name="land" value={form.land} onChange={handleChange}>
                <option value="">Select land size</option>
                <option value="Less than 1 acre">Less than 1 acre</option>
                <option value="1-5 acres">1–5 acres</option>
                <option value="More than 5 acres">More than 5 acres</option>
              </select>
            </div>

            <div className="crop-field">
              <label>6. Farming Goal</label>
              <select name="goal" value={form.goal} onChange={handleChange}>
                <option value="">Select goal</option>
                <option value="Food grains">Food grains</option>
                <option value="Oilseeds">Oilseeds</option>
                <option value="Cash crops">Cash crops</option>
                <option value="Vegetables">Vegetables</option>
                <option value="Pulses">Pulses</option>
                <option value="Fruits">Fruits</option>
              </select>
            </div>

            <div className="crop-field">
              <label>7. Crop Duration</label>
              <select name="duration" value={form.duration} onChange={handleChange}>
                <option value="">Select duration</option>
                <option value="Very Short">Very Short</option>
                <option value="Short">Short</option>
                <option value="Medium">Medium</option>
                <option value="Long">Long</option>
              </select>
            </div>

            <div className="crop-field">
              <label>8. Soil pH Level</label>
              <select name="ph" value={form.ph} onChange={handleChange}>
                <option value="">Select soil pH</option>
                <option value="Acidic">Acidic (Below 6)</option>
                <option value="Neutral">Neutral (6–7.5)</option>
                <option value="Alkaline">Alkaline (Above 7.5)</option>
              </select>
            </div>

            <div className="crop-field">
              <label>9. Soil Fertility</label>
              <select name="fertility" value={form.fertility} onChange={handleChange}>
                <option value="">Select fertility</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div className="crop-field">
              <label>10. Irrigation Facility</label>
              <select name="irrigation" value={form.irrigation} onChange={handleChange}>
                <option value="">Select irrigation</option>
                <option value="Drip">Drip irrigation</option>
                <option value="Canal">Canal irrigation</option>
                <option value="Borewell">Borewell</option>
                <option value="Rainwater">Rainwater only</option>
              </select>
            </div>

          </div>

          {/* WEATHER SECTION */}
          <div className="crop-field" style={{ marginTop: "25px" }}>

            <label>🌦️ Weather-Based Recommendation (Optional)</label>

            <p>
              Enter your city to check current weather conditions.
            </p>

            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city name, e.g. Muktsar"
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                marginTop: "8px"
              }}
            />

            <button
              type="button"
              className="crop-submit"
              onClick={handleWeather}
              disabled={weatherLoading}
              style={{ marginTop: "10px" }}
            >
              {weatherLoading ? "Checking Weather..." : "🌤️ Check Weather"}
            </button>

            {weatherError && (
              <p className="crop-error">{weatherError}</p>
            )}

            {weather && (
              <div className="crop-note" style={{ marginTop: "12px" }}>
                <h3>Weather for {weather.city}, {weather.country}</h3>
                <p>🌡️ Temperature: {weather.temperature}°C</p>
                <p>🌧️ Maximum rain probability today: {weather.rain}%</p>
                <p>Weather conditions will be included in crop scoring.</p>
              </div>
            )}

          </div>

          {error && (
            <p className="crop-error">{error}</p>
          )}

          <div className="crop-buttons">

            <button type="submit" className="crop-submit">
              🌱 Find Suitable Crops
            </button>

            <button
              type="button"
              className="crop-reset"
              onClick={resetForm}
            >
              Reset
            </button>

          </div>

        </form>
      </section>

      {/* RECOMMENDATION RESULTS */}
      {results !== null && (
        <section className="crop-results">

          <h2>🌾 Recommended Crops</h2>

          {results.length > 0 ? (

            <>
              <p>
                Showing crops ranked by their matching percentage.
              </p>

              <div className="crop-card-grid">

                {results.slice(0, 6).map((crop) => (
                  <article className="crop-card" key={crop.name}>

                    <span className="crop-emoji">
                      {crop.emoji}
                    </span>

                    <h3>{crop.name}</h3>

                    <p>{crop.description}</p>

                    <h3>{crop.score}% Match</h3>

                    <p>
                      {crop.totalMatched} matching conditions
                    </p>

                    <div className="crop-details">
                      <span>📅 {crop.days}</span>
                      <span>🌱 {crop.season} Season</span>
                      <span>💧 {crop.water} Water</span>
                    </div>

                    <div className="crop-note">
                      <strong>🌿 Growing Tips:</strong>
                      <p>{crop.tips}</p>
                    </div>

                    <div className="crop-note">
                      <strong>Matched Conditions:</strong>
                      <p>{crop.matchedConditions.join(", ")}</p>
                    </div>

                  </article>
                ))}

              </div>

              <p className="crop-note">
                Percentages indicate compatibility with sample crop
                requirements, not guaranteed crop success.
                Consult local agricultural experts before planting.
              </p>
            </>

          ) : (

            <p>
              No matching crops found. Try changing your answers.
            </p>

          )}

        </section>
      )}

      {/* EXPLORE MAJOR CROPS WITH PAGINATION */}
      <section className="all-crops-section">

        <h2>🌿 Explore Major Crops</h2>

        <div className="crop-card-grid">

          {displayedCrops.map((crop) => (
            <article className="crop-card" key={crop.name}>

              <span className="crop-emoji">
                {crop.emoji}
              </span>

              <h3>{crop.name}</h3>

              <p>{crop.description}</p>

              <div className="crop-details">
                <span>📅 {crop.days}</span>
                <span>🌱 {crop.season} Season</span>
              </div>

              <div className="crop-note">
                <strong>Growing Tips:</strong>
                <p>{crop.tips}</p>
              </div>

            </article>
          ))}

        </div>

        {/* PAGINATION BUTTONS */}
        <div className="crop-buttons">

          <button
            type="button"
            className="crop-reset"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            Previous
          </button>

          <span>
            Page {currentPage} of {totalPages}
          </span>

          <button
            type="button"
            className="crop-submit"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            Next
          </button>

        </div>

      </section>

    </div>
  );
}

export default CropRecommendation;
