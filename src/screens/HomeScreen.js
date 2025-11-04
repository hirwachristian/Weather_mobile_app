import { LinearGradient } from 'expo-linear-gradient';
import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    ScrollView,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import RecentSearches from '../components/RecentSearches';
import SearchBar from '../components/SearchBar';
import WeatherCard from '../components/WeatherCard';
import { WeatherService } from '../services/weatherService';
import { styles } from '../styles/styles';
import { WEATHER_BACKGROUNDS } from '../utils/constants';

const HomeScreen = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [units, setUnits] = useState('metric');
  const [recentSearches, setRecentSearches] = useState([]);

  // Load recent searches from storage on app start
  useEffect(() => {
    // In a real app, you would load from AsyncStorage here
    const savedSearches = ['London', 'New York', 'Tokyo']; // Default cities
    setRecentSearches(savedSearches);
    
    // Load weather for default city
    loadWeather('London');
  }, []);

  const loadWeather = async (cityName) => {
    if (!cityName.trim()) return;
    
    setLoading(true);
    setError('');
    
    try {
      const data = await WeatherService.getCurrentWeather(cityName, units);
      setWeatherData(data);
      addToRecentSearches(cityName);
    } catch (err) {
      setError(err.message);
      console.error('Weather loading error:', err);
    } finally {
      setLoading(false);
    }
  };

  const getCurrentLocation = async () => {
    setLoading(true);
    setError('');
    
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        setError('Permission to access location was denied');
        setLoading(false);
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;
      
      const data = await WeatherService.getWeatherByCoords(latitude, longitude, units);
      setWeatherData(data);
      addToRecentSearches(data.name);
      
    } catch (err) {
      setError('Failed to get location weather');
      console.error('Location error:', err);
    } finally {
      setLoading(false);
    }
  };

  const addToRecentSearches = (cityName) => {
    if (!cityName || recentSearches.includes(cityName)) return;
    
    const updatedSearches = [cityName, ...recentSearches.slice(0, 4)];
    setRecentSearches(updatedSearches);
    
    // In a real app, you would save to AsyncStorage here
    // await AsyncStorage.setItem('recentSearches', JSON.stringify(updatedSearches));
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    // await AsyncStorage.removeItem('recentSearches');
  };

  const toggleUnits = () => {
    const newUnits = units === 'metric' ? 'imperial' : 'metric';
    setUnits(newUnits);
    
    // Reload current weather with new units
    if (weatherData) {
      loadWeather(weatherData.name);
    }
  };

  const getBackgroundColors = () => {
    if (!weatherData) return WEATHER_BACKGROUNDS.default;
    
    const condition = weatherData.weather[0].main;
    return WEATHER_BACKGROUNDS[condition] || WEATHER_BACKGROUNDS.default;
  };

  return (
    <LinearGradient
      colors={getBackgroundColors()}
      style={styles.background}
    >
      <ScrollView 
        style={styles.container}
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Weather App</Text>
            <Text style={styles.subtitle}>Stay informed about the weather</Text>
          </View>

          {/* Unit Toggle */}
          <View style={styles.unitToggle}>
            <TouchableOpacity
              style={[
                styles.unitButton,
                units === 'metric' && styles.unitButtonActive
              ]}
              onPress={() => units !== 'metric' && toggleUnits()}
            >
              <Text style={[
                styles.unitText,
                units === 'metric' ? styles.unitTextActive : styles.unitTextInactive
              ]}>
                °C
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.unitButton,
                units === 'imperial' && styles.unitButtonActive
              ]}
              onPress={() => units !== 'imperial' && toggleUnits()}
            >
              <Text style={[
                styles.unitText,
                units === 'imperial' ? styles.unitTextActive : styles.unitTextInactive
              ]}>
                °F
              </Text>
            </TouchableOpacity>
          </View>

          {/* Search Bar */}
          <SearchBar
            onSearch={loadWeather}
            onLocationPress={getCurrentLocation}
            loading={loading}
          />

          {/* Error Message */}
          {error ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          {/* Loading Indicator */}
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#3498db" />
              <Text style={styles.loadingText}>Loading weather data...</Text>
            </View>
          ) : null}

          {/* Weather Card */}
          {weatherData && !loading && (
            <WeatherCard weatherData={weatherData} units={units} />
          )}

          {/* Recent Searches */}
          <RecentSearches
            recentSearches={recentSearches}
            onSelectCity={loadWeather}
            onClearRecent={clearRecentSearches}
          />

          {/* Empty State */}
          {!weatherData && !loading && !error && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>
                Search for a city or use your current location to see weather information
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

export default HomeScreen;