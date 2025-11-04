import { LinearGradient } from 'expo-linear-gradient';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import {
  Clock,
  Droplets,
  Gauge,
  MapPin,
  Navigation,
  Search,
  Trash2,
  Wind
} from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

// API Configuration
const API_KEY = 'e04b645d10d803aba98f4f7de6abbaf5';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Weather condition backgrounds
const WEATHER_BACKGROUNDS = {
  Clear: ['#FFD700', '#FFA500'],
  Clouds: ['#B0B0B0', '#808080'],
  Rain: ['#4A90E2', '#2C3E50'],
  Snow: ['#E8F4F8', '#B0C4DE'],
  Thunderstorm: ['#2C3E50', '#34495E'],
  Drizzle: ['#87CEEB', '#4682B4'],
  Mist: ['#D3D3D3', '#A9A9A9'],
  default: ['#667eea', '#764ba2']
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  content: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    marginTop: 5,
    opacity: 0.9,
  },
  searchContainer: {
    marginBottom: 20,
  },
  weatherCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  locationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  locationText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
    flex: 1,
  },
  temperature: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  feelsLike: {
    fontSize: 16,
    color: '#7F8C8D',
    marginBottom: 5,
  },
  description: {
    fontSize: 18,
    color: '#34495E',
    fontWeight: '600',
  },
  weatherIcon: {
    width: 100,
    height: 100,
  },
  mapButton: {
    padding: 8,
    marginRight: 10,
    backgroundColor: 'rgba(52, 152, 219, 0.1)',
    borderRadius: 20,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  detailItem: {
    width: '48%' as any,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(52, 152, 219, 0.1)',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  detailText: {
    fontSize: 14,
    color: '#2C3E50',
    fontWeight: '500',
  },
  errorContainer: {
    backgroundColor: 'rgba(231, 76, 60, 0.9)',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },
  errorText: {
    color: '#FFFFFF',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '500',
  },
  loadingContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#2C3E50',
    fontWeight: '500',
  },
  unitToggle: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    padding: 5,
    alignSelf: 'center',
    marginBottom: 20,
  },
  unitButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 15,
  },
  unitButtonActive: {
    backgroundColor: '#FFFFFF',
  },
  unitText: {
    fontSize: 14,
    fontWeight: '600',
  },
  unitTextActive: {
    color: '#2C3E50',
  },
  unitTextInactive: {
    color: '#FFFFFF',
  },
  recentSearches: {
    marginTop: 10,
  },
  recentTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },
  recentText: {
    color: '#FFFFFF',
    fontSize: 16,
    marginLeft: 10,
    flex: 1,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    opacity: 0.8,
  },
});

// Weather Service
class WeatherService {
  static async getCurrentWeather(cityName: string, units = 'metric') {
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
      throw new Error(error instanceof Error ? error.message : 'Network error occurred');
    }
  }

  static async getWeatherByCoords(lat: number, lon: number, units = 'metric') {
    try {
      const response = await fetch(
        `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${units}`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch weather data for location');
      }
      
      return await response.json();
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : 'Network error occurred');
    }
  }

  // Add geocoding service to get city coordinates
  static async getCityCoordinates(cityName: string) {
    try {
      const response = await fetch(
        `http://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(cityName)}&limit=1&appid=${API_KEY}`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch city coordinates');
      }
      
      const data = await response.json();
      if (data && data.length > 0) {
        return {
          latitude: data[0].lat,
          longitude: data[0].lon,
          name: data[0].name,
          country: data[0].country,
        };
      }
      throw new Error('City not found');
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : 'Network error occurred');
    }
  }
}

// Search Bar Component
const SearchBar = ({ onSearch, onLocationPress, loading }: any) => {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    if (query.trim()) {
      onSearch(query.trim());
      setQuery('');
    }
  };

  return (
    <View style={styles.searchContainer}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <View style={{ 
          flex: 1, 
          flexDirection: 'row', 
          alignItems: 'center', 
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          borderRadius: 25,
          paddingHorizontal: 15,
          marginRight: 10,
          height: 50,
        }}>
          <Search size={20} color="#7F8C8D" />
          <TextInput
            style={{
              flex: 1,
              marginLeft: 10,
              fontSize: 16,
              color: '#2C3E50',
            }}
            placeholder="Search for a city..."
            placeholderTextColor="#7F8C8D"
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
            editable={!loading}
          />
        </View>
        
        <TouchableOpacity
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            width: 50,
            height: 50,
            borderRadius: 25,
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onPress={onLocationPress}
          disabled={loading}
        >
          <MapPin size={24} color="#2C3E50" />
        </TouchableOpacity>
      </View>
      
      <TouchableOpacity
        style={{
          backgroundColor: '#3498db',
          height: 50,
          borderRadius: 25,
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: 10,
          opacity: loading ? 0.6 : 1,
        }}
        onPress={handleSearch}
        disabled={loading || !query.trim()}
      >
        <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '600' }}>Get Weather</Text>
      </TouchableOpacity>
    </View>
  );
};

// Weather Card Component
const WeatherCard = ({ weatherData, units, onViewMap }: any) => {
  if (!weatherData) return null;

  const { name, sys, main, weather, wind } = weatherData;
  const temperature = Math.round(main.temp);
  const feelsLike = Math.round(main.feels_like);
  const description = weather[0].description;
  const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

  const tempUnit = units === 'metric' ? '°C' : '°F';
  const speedUnit = units === 'metric' ? 'm/s' : 'mph';

  const DetailItem = ({ icon: Icon, value, label }: any) => (
    <View style={styles.detailItem}>
      <Icon size={20} color="#3498db" style={{ marginRight: 10 }} />
      <Text style={styles.detailText}>
        {value} {label}
      </Text>
    </View>
  );

  return (
    <View style={styles.weatherCard}>
      {/* Location Header with Map Button */}
      <View style={styles.locationHeader}>
        <View style={{ flex: 1 }}>
          <Text style={styles.locationText}>
            {name}, {sys.country}
          </Text>
          <Text style={styles.description}>
            {description}
          </Text>
        </View>
        <TouchableOpacity 
          onPress={() => onViewMap(name)}
          style={styles.mapButton}
        >
          <MapPin size={24} color="#3498db" />
        </TouchableOpacity>
        <Image
          source={{ uri: iconUrl }}
          style={styles.weatherIcon}
          resizeMode="contain"
        />
      </View>

      <View style={{ marginBottom: 20 }}>
        <Text style={styles.temperature}>
          {temperature}{tempUnit}
        </Text>
        <Text style={styles.feelsLike}>
          Feels like {feelsLike}{tempUnit}
        </Text>
      </View>

      <View style={styles.detailsGrid}>
        <DetailItem
          icon={Droplets}
          value={main.humidity}
          label="% Humidity"
        />
        <DetailItem
          icon={Wind}
          value={wind.speed}
          label={speedUnit}
        />
        <DetailItem
          icon={Gauge}
          value={main.pressure}
          label="hPa"
        />
        <DetailItem
          icon={Navigation}
          value={wind.deg || 0}
          label="° Wind"
        />
      </View>
    </View>
  );
};

// Recent Searches Component
const RecentSearches = ({ recentSearches, onSelectCity, onClearRecent }: any) => {
  if (!recentSearches.length) return null;

  return (
    <View style={styles.recentSearches}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={styles.recentTitle}>Recent Searches</Text>
        <TouchableOpacity onPress={onClearRecent}>
          <Trash2 size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
      
      <ScrollView style={{ maxHeight: 150 }} showsVerticalScrollIndicator={false}>
        {recentSearches.map((city: string, index: number) => (
          <TouchableOpacity
            key={index}
            style={styles.recentItem}
            onPress={() => onSelectCity(city)}
          >
            <Clock size={18} color="#FFFFFF" />
            <Text style={styles.recentText}>{city}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

// Main Weather Screen
export default function WeatherScreen() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [units, setUnits] = useState('metric');
  const [recentSearches, setRecentSearches] = useState(['London', 'New York', 'Tokyo']);
  const router = useRouter();

  useEffect(() => {
    loadWeather('London');
  }, []);

  const loadWeather = async (cityName: string) => {
    if (!cityName.trim()) return;
    
    setLoading(true);
    setError('');
    
    try {
      const data = await WeatherService.getCurrentWeather(cityName, units);
      setWeatherData(data);
      addToRecentSearches(cityName);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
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
    } finally {
      setLoading(false);
    }
  };

  const addToRecentSearches = (cityName: string) => {
    if (!cityName || recentSearches.includes(cityName)) return;
    
    const updatedSearches = [cityName, ...recentSearches.slice(0, 4)];
    setRecentSearches(updatedSearches);
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
  };

  const toggleUnits = () => {
    const newUnits = units === 'metric' ? 'imperial' : 'metric';
    setUnits(newUnits);
    
    if (weatherData) {
      loadWeather((weatherData as any).name);
    }
  };

  const handleViewMap = (cityName: string) => {
  router.push({
    pathname: '/map' as any,  // Temporary fix
    params: { city: cityName }
  });
};

  const getBackgroundColors = () => {
    if (!weatherData) return WEATHER_BACKGROUNDS.default;
    
    const condition = (weatherData as any).weather[0].main;
    return (WEATHER_BACKGROUNDS as any)[condition] || WEATHER_BACKGROUNDS.default;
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
          <View style={styles.header}>
            <Text style={styles.title}>Weather App</Text>
            <Text style={styles.subtitle}>Stay informed about the weather</Text>
          </View>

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

          <SearchBar
            onSearch={loadWeather}
            onLocationPress={getCurrentLocation}
            loading={loading}
          />

          {error ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#3498db" />
              <Text style={styles.loadingText}>Loading weather data...</Text>
            </View>
          ) : null}

          {weatherData && !loading && (
            <WeatherCard 
              weatherData={weatherData} 
              units={units} 
              onViewMap={handleViewMap}
            />
          )}

          <RecentSearches
            recentSearches={recentSearches}
            onSelectCity={loadWeather}
            onClearRecent={clearRecentSearches}
          />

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
}