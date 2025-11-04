import {
    Droplets,
    Gauge,
    Navigation,
    Wind
} from 'lucide-react-native';
import { Image, Text, View } from 'react-native';
import { styles } from '../styles/styles';

const WeatherCard = ({ weatherData, units }) => {
  if (!weatherData) return null;

  const { 
    name, 
    sys, 
    main, 
    weather, 
    wind 
  } = weatherData;

  const temperature = Math.round(main.temp);
  const feelsLike = Math.round(main.feels_like);
  const weatherCondition = weather[0].main;
  const description = weather[0].description;
  const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

  const tempUnit = units === 'metric' ? '°C' : '°F';
  const speedUnit = units === 'metric' ? 'm/s' : 'mph';

  const DetailItem = ({ icon: Icon, value, label }) => (
    <View style={styles.detailItem}>
      <Icon size={20} color="#3498db" style={styles.detailIcon} />
      <Text style={styles.detailText}>
        {value} {label}
      </Text>
    </View>
  );

  return (
    <View style={styles.weatherCard}>
      {/* Location Header */}
      <View style={styles.locationHeader}>
        <View style={{ flex: 1 }}>
          <Text style={styles.locationText}>
            {name}, {sys.country}
          </Text>
          <Text style={styles.description}>
            {description}
          </Text>
        </View>
        <Image
          source={{ uri: iconUrl }}
          style={styles.weatherIcon}
          resizeMode="contain"
        />
      </View>

      {/* Current Weather */}
      <View style={styles.currentWeather}>
        <View style={styles.temperatureSection}>
          <Text style={styles.temperature}>
            {temperature}{tempUnit}
          </Text>
          <Text style={styles.feelsLike}>
            Feels like {feelsLike}{tempUnit}
          </Text>
        </View>
      </View>

      {/* Weather Details Grid */}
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

export default WeatherCard;