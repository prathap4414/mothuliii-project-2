import axios from 'axios';

const apiKey = process.env.REACT_APP_API_KEY;
const apiUrlCurrent = 'https://api.openweathermap.org/data/2.5/weather';
const apiUrlForecast = 'https://api.openweathermap.org/data/2.5/forecast';

const getWeatherData = async (city) => {
  try {
    const response = await axios.get(apiUrlCurrent, {
      params: {
        q: city,
        appid: apiKey,
        units: 'metric',
      },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

const getForecastData = async (city) => {
  try {
    const response = await axios.get(apiUrlForecast, {
      params: {
        q: city,
        appid: apiKey,
        units: 'metric',
      },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export { getWeatherData, getForecastData };
