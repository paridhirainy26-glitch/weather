import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const API_KEY = "6c19c7c1f5f075030a34e954c65ed196"; // replace with your OpenWeather key

  const fetchWeather = async () => {
    if (!city) return;
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();

      if (data.cod === 200) {
        setWeather(data);
      } else {
        setWeather(null);
        alert("City not found!");
      }
    } catch (error) {
      console.error("Error fetching weather:", error);
    }
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h1>🌤 Weather Information App</h1>
      </header>

      {/* Main weather content */}
      <main className="weather">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeather}>Get Weather</button>

        {weather && (
          <div className="weather-card">
            <h2>
              {weather.name}, {weather.sys.country}
            </h2>
            <p>🌡 Temperature: {weather.main.temp}°C</p>
            <p>☁ Condition: {weather.weather[0].description}</p>
            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="weather icon"
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>Powered by OpenWeather API | Built with ❤ using React + Vite</p>
      </footer>
    </div>
  );
}

export default App;
