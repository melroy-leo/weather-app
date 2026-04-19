
import { useState } from "react";
import axios from "axios";

function Weather() {
  const [city, setcity] = useState("");
  const [weather, setweather] = useState("");
  const [temp, settemp] = useState("");
  const [desc, setdesc] = useState("");

  function handleCity(evt) {
    setcity(evt.target.value);
  }

  function getWeather() {
    if (!city) return;

    axios(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=7bf5f9b2953dfbc2a1ffa8af929bc4bc&units=metric`
    )
      .then(function (success) {
        setweather(success.data.weather[0].main);
        setdesc(success.data.weather[0].description);
        settemp(success.data.main.temp);
      })
      .catch(() => {
        alert("City not found");
      });
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-800 text-white">

      <div className="backdrop-blur-lg bg-white/10 border border-white/20 p-8 rounded-2xl shadow-2xl w-[350px] text-center transition-all duration-500">

        <h2 className="text-2xl font-bold mb-2">🌤 Weather App</h2>
        <p className="text-sm mb-5 opacity-80">
          Check weather instantly
        </p>

        <input
          onChange={handleCity}
          type="text"
          placeholder="Enter city..."
          className="w-full p-2 rounded-lg text-black outline-none mb-3 focus:ring-2 focus:ring-blue-400"
        />

        <button
          onClick={getWeather}
          className="w-full bg-black py-2 rounded-lg hover:bg-gray-800 transition"
        >
          Get Weather
        </button>

        {weather && (
          <div className="mt-6 space-y-2 animate-pulse">

            <h3 className="text-xl font-semibold">{city}</h3>

            <p className="text-4xl font-bold">{temp}°C</p>

            <p className="capitalize">{desc}</p>

            <p className="text-sm opacity-80">{weather}</p>

          </div>
        )}

      </div>
    </div>
  );
}

export default Weather;