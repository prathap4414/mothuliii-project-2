// App.js
import React, { useState, useEffect } from 'react';
import WeatherCard from './components/WeatherCard';
import Calendar from './components/Calendar';
import MeteorologicalPredictions from './components/MeteorologicalPredictions';
import { getWeatherData, getForecastData } from './services/WeatherService';

const getMostCommonDescription = (descriptions) => {
  const count = descriptions.reduce((acc, description) => {
    acc[description] = (acc[description] || 0) + 1;
    return acc;
  }, {});

  return Object.entries(count).sort((a, b) => b[1] - a[1])[0][0];
};

const buildPredictions = (forecastData) => {
  if (!forecastData?.list) {
    return [];
  }

  const days = forecastData.list.reduce((result, item) => {
    const date = new Date(item.dt * 1000);
    const dayKey = date.toLocaleDateString(undefined, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });

    if (!result[dayKey]) {
      result[dayKey] = {
        temps: [],
        descriptions: [],
      };
    }

    result[dayKey].temps.push(item.main.temp);
    result[dayKey].descriptions.push(item.weather[0].description);

    return result;
  }, {});

  return Object.entries(days)
    .slice(0, 5)
    .map(([day, data]) => ({
      day,
      high: Math.max(...data.temps).toFixed(1),
      low: Math.min(...data.temps).toFixed(1),
      description: getMostCommonDescription(data.descriptions),
    }));
};

const App = () => {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [date, setDate] = useState('');
  const [meteorologicalPredictions, setMeteorologicalPredictions] = useState([]);

  useEffect(() => {
    const currentDate = new Date().toDateString();
    setDate(currentDate);
  }, []);

  const handleSearch = async () => {
    try {
      const [data, forecastData] = await Promise.all([
        getWeatherData(city),
        getForecastData(city),
      ]);

      setWeatherData(data);
      setMeteorologicalPredictions(buildPredictions(forecastData));
    } catch (error) {
      console.error('Error fetching weather data:', error);
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
      {weatherData && <WeatherCard data={weatherData} />}
      {date && <Calendar date={date} />}
      {meteorologicalPredictions.length > 0 && (
        <MeteorologicalPredictions predictions={meteorologicalPredictions} />
      )}
    </div>
  );
};

export default App;
