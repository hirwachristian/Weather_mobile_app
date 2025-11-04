import { Clock, Trash2 } from 'lucide-react-native';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../styles/styles';

const RecentSearches = ({ recentSearches, onSelectCity, onClearRecent }) => {
  if (!recentSearches.length) return null;

  return (
    <View style={styles.recentSearches}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={styles.recentTitle}>Recent Searches</Text>
        <TouchableOpacity onPress={onClearRecent}>
          <Trash2 size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
      
      <ScrollView 
        style={{ maxHeight: 150 }}
        showsVerticalScrollIndicator={false}
      >
        {recentSearches.map((city, index) => (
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

export default RecentSearches;