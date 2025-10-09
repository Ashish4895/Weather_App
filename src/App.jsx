import { useState } from 'react';
import axios from "axios";

const apiClient = axios.create({
  baseURL: "https://api.openweathermap.org/data/2.5",
  timeout: 5000,
});

apiClient.interceptors.response.use(null, async (error) => {
  const config = error.config;

  if(!error.response && config && !config.__isRetryRequest) {
    config.__isRetryRequest = true;
    console.log("Network error, retrying request...");
    return apiClient(config); 
  }

  return Promise.reject(error);
});


function App() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = '8f680d00bf28c069a5e4b53f0017ac81';

  const getWeather = async () => {
    if (!city) {
      setError('Please enter a city name.');
      setWeatherData(null);
      return;
    }

    setIsLoading(true);
    setError(null);
    setWeatherData(null); 

    try {
      const response = await apiClient.get(`/weather`,{
        params: {
          q : city,
          appid: API_KEY,
          units: 'metric',
        },
      });

      
      // if (!response.ok) {
      //   throw new Error('City not found. Please try again.');
      // }

      // const data = await response.json();
      setWeatherData(response.data);
    } catch (err) {
      setWeatherData(null);
      setError(
        err.response?.data?.message
        ? `Error: ${err.response.data.message}`
        : err.message
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setCity(e.target.value);
  };

  const handleKeyDown = (e) => {
  if (e.key === 'Enter') {
    getWeather();
  }
};

  return (
    <div className="bg-gray-200 flex items-center justify-center min-h-screen">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <div className="flex justify-between mb-6">
          <input
            type="text"
            id="city"
            placeholder="Enter city name..."
            className="w-full px-4 py-2 border rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={city}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
          />
          <button
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-r-md"
            id="search"
            onClick={getWeather}
          >
            Search
          </button>
        </div>

        <div className="text-center">
          {isLoading && (
            <div className="text-gray-500">
              <p>Loading...</p>
            </div>
          )}

          {weatherData && (
            <>
              <h2 className="text-4xl font-bold text-gray-800" id="city-name">
                {weatherData.name}
              </h2>
              <p className="text-gray-500" id="current-date">
                {new Date().toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </p>

              <div className="flex items-center justify-center my-6">
                <div className="ml-4" id="result">
                  <p className="text-5xl font-bold">{Math.round(weatherData.main.temp)}°C</p>
                  <p className="text-gray-600 capitalize">{weatherData.weather[0].description}</p>
                </div>
              </div>

              <div className="flex justify-around text-gray-700">
                <div>
                  <p className="font-semibold">Humidity</p>
                  <p>{weatherData.main.humidity}%</p>
                </div>
                <div>
                  <p className="font-semibold">Wind Speed</p>
                  <p>{weatherData.wind.speed} m/s</p>
                </div>
              </div>
            </>
          )}

          {error && <p className="text-red-500 mt-4">{error}</p>}

          {!weatherData && !error && !isLoading && (
             <p className="text-gray-500">Enter a city to get the weather.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
