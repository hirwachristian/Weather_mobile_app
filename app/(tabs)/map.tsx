import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, Navigation } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

// Weather Service for geocoding
class WeatherService {
  static async getCityCoordinates(cityName: string) {
    const API_KEY = 'e04b645d10d803aba98f4f7de6abbaf5';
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

// Mock city coordinates as fallback
const CITY_COORDINATES: { [key: string]: { latitude: number; longitude: number } } = {
  'London': { latitude: 51.5074, longitude: -0.1278 },
  'New York': { latitude: 40.7128, longitude: -74.0060 },
  'Tokyo': { latitude: 35.6762, longitude: 139.6503 },
  'Paris': { latitude: 48.8566, longitude: 2.3522 },
  'Sydney': { latitude: -33.8688, longitude: 151.2093 },
  'Dubai': { latitude: 25.2048, longitude: 55.2708 },
  'Mumbai': { latitude: 19.0760, longitude: 72.8777 },
  'Berlin': { latitude: 52.5200, longitude: 13.4050 },
  'Rome': { latitude: 41.9028, longitude: 12.4964 },
  'Madrid': { latitude: 40.4168, longitude: -3.7038 },
};

export default function MapScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();
  
  const [city, setCity] = useState('');
  const [coordinates, setCoordinates] = useState<{ latitude: number; longitude: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadCityCoordinates = async () => {
      if (params.city) {
        const cityName = Array.isArray(params.city) ? params.city[0] : params.city;
        setCity(cityName);
        
        try {
          // Try to get real coordinates from OpenWeatherMap Geocoding API
          const coords = await WeatherService.getCityCoordinates(cityName);
          setCoordinates({
            latitude: coords.latitude,
            longitude: coords.longitude
          });
        } catch (err) {
          console.error('Geocoding error:', err);
          // Fallback to mock coordinates
          const cityCoords = CITY_COORDINATES[cityName] || CITY_COORDINATES['London'];
          setCoordinates(cityCoords);
          setError('Using approximate location');
        } finally {
          setLoading(false);
        }
      }
    };

    loadCityCoordinates();
  }, [params.city]);

  const handleBack = () => {
    router.back();
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3498db" />
        <Text style={styles.loadingText}>Loading map...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <ArrowLeft size={24} color="#2C3E50" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{city}</Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* Map */}
      {coordinates && (
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: coordinates.latitude,
            longitude: coordinates.longitude,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          }}
          region={{
            latitude: coordinates.latitude,
            longitude: coordinates.longitude,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          }}
        >
          <Marker
            coordinate={coordinates}
            title={city}
            description={`Weather location for ${city}`}
          >
            <View style={styles.marker}>
              <Navigation size={20} color="#FFFFFF" />
            </View>
          </Marker>
        </MapView>
      )}

      {/* Map Controls */}
      <View style={styles.controls}>
        <Text style={styles.locationText}>
          📍 {coordinates?.latitude.toFixed(4)}, {coordinates?.longitude.toFixed(4)}
        </Text>
        {error && (
          <Text style={styles.errorText}>{error}</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#7f8c8d',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
    paddingTop: 50,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  headerSpacer: {
    width: 40,
  },
  map: {
    flex: 1,
  },
  marker: {
    backgroundColor: '#3498db',
    padding: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  controls: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  locationText: {
    fontSize: 14,
    color: '#2C3E50',
    fontWeight: '500',
    textAlign: 'center',
  },
  errorText: {
    fontSize: 12,
    color: '#e74c3c',
    textAlign: 'center',
    marginTop: 4,
  },
});