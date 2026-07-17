import React, { useState, useEffect } from "react";

function Weather() {
  const [district, setDistrict] = useState("Chennai");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_KEY = "c9b94e7d907187d0e0fb2b4be1056b55";

  const districts = [
    "Chennai",
    "Coimbatore",
    "Madurai",
    "Trichy",
    "Salem",
    "Erode",
    "Tirunelveli",
    "Thoothukudi",
    "Thanjavur",
    "Dindigul",
    "Vellore",
    "Namakkal",
    "Karur",
    "Kanchipuram",
    "Cuddalore",
    "Nagapattinam",
    "Mayiladuthurai",
    "Ariyalur",
    "Perambalur",
    "Pudukkottai",
    "Ramanathapuram",
    "Sivagangai",
    "Virudhunagar",
    "Tenkasi",
    "Kanyakumari",
    "Krishnagiri",
    "Dharmapuri",
    "Tiruppur",
    "Nilgiris",
    "Theni",
    "Tiruvallur",
    "Tiruvannamalai",
    "Ranipet",
    "Tiruvarur",
    "Villupuram",
    "Kallakurichi",
    "Chengalpattu",
    "Tirupattur"
  ];

  const getWeather = async (city) => {
    setLoading(true);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();

      if (data.cod === 200) {
        setWeather(data);
      } else {
        setWeather(null);
      }
    } catch (error) {
      setWeather(null);
    }

    setLoading(false);
  };

  useEffect(() => {
  getWeather(district);
}, [district]);

  const handleSearch = () => {
    getWeather(district);
  };

  return (
    <div className="card">
      <h2>🌦 Tamil Nadu Weather Dashboard</h2>

      <select
        value={district}
        onChange={(e) => setDistrict(e.target.value)}
        style={{
          padding: "10px",
          borderRadius: "10px",
          width: "220px",
          marginRight: "10px"
        }}
      >
        {districts.map((item, index) => (
          <option key={index} value={item}>
            {item}
          </option>
        ))}
      </select>

      <button
        onClick={handleSearch}
        className="action-btn"
      >
        Get Weather
      </button>

      <br /><br />

      {loading && <h3>Loading weather...</h3>}

      {weather && (
        <div className="result-box">
          <h3>📍 {weather.name}</h3>
          <h2>{weather.main.temp} °C</h2>
          <p>🌥 {weather.weather[0].main}</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
          <p>🌬 Wind: {weather.wind.speed} m/s</p>
          <p>🌡 Feels Like: {weather.main.feels_like} °C</p>
          <p>📊 Pressure: {weather.main.pressure} hPa</p>
        </div>
      )}

      {!loading && !weather && (
        <div className="result-box">
          <p>Weather data not found.</p>
        </div>
      )}
    </div>
  );
}

export default Weather;