// OpenWeatherMap API Configuration
export const API_KEY = 'e04b645d10d803aba98f4f7de6abbaf5'; // Replace with your actual API key
export const BASE_URL = 'https://api.openweathermap.org/data/2.5';
export const ICON_URL = 'https://openweathermap.org/img/wn';

// Weather condition backgrounds
export const WEATHER_BACKGROUNDS = {
  Clear: ['#FFD700', '#FFA500'], // Sunny - Gold to Orange
  Clouds: ['#B0B0B0', '#808080'], // Cloudy - Light Gray to Dark Gray
  Rain: ['#4A90E2', '#2C3E50'],   // Rain - Blue to Dark Blue
  Snow: ['#E8F4F8', '#B0C4DE'],   // Snow - Light Blue to Steel Blue
  Thunderstorm: ['#2C3E50', '#34495E'], // Storm - Dark Blue
  Drizzle: ['#87CEEB', '#4682B4'], // Drizzle - Sky Blue to Steel Blue
  Mist: ['#D3D3D3', '#A9A9A9'],   // Mist - Light Gray to Dark Gray
  default: ['#667eea', '#764ba2']  // Default - Purple gradient
};

// Weather icons mapping
export const WEATHER_ICONS = {
  Clear: 'sun',
  Clouds: 'cloud',
  Rain: 'cloud-rain',
  Snow: 'cloud-snow',
  Thunderstorm: 'cloud-lightning',
  Drizzle: 'cloud-drizzle',
  Mist: 'cloud-fog',
  default: 'cloud'
};