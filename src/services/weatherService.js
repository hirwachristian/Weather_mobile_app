import { API_KEY, BASE_URL } from '../utils/constants';

export class WeatherService {
  static async getCurrentWeather(cityName, units = 'metric') {
    try {
      const response = await fetch(
        `${BASE_URL}/weather?q=${encodeURIComponent(cityName)}&appid=${API_KEY}&units=${units}`
      );
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to fetch weather data');
      }
      
      return await response.json();
    } catch (error) {
      throw new Error(error.message || 'Network error occurred');
    }
  }

  static async getForecast(cityName, units = 'metric') {
    try {
      const response = await fetch(
        `${BASE_URL}/forecast?q=${encodeURIComponent(cityName)}&appid=${API_KEY}&units=${units}`
      );
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to fetch forecast data');
      }
      
      return await response.json();
    } catch (error) {
      throw new Error(error.message || 'Network error occurred');
    }
  }

  static async getWeatherByCoords(lat, lon, units = 'metric') {
    try {
      const response = await fetch(
        `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${units}`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch weather data for location');
      }
      
      return await response.json();
    } catch (error) {
      throw new Error(error.message || 'Network error occurred');
    }
  }

  static getWeatherIconUrl(iconCode) {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  }
}