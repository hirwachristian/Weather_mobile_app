import { MapPin, Search } from 'lucide-react-native';
import { useState } from 'react';
import { TextInput, TouchableOpacity, View } from 'react-native';
import { styles } from '../styles/styles';

const SearchBar = ({ onSearch, onLocationPress, loading }) => {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    if (query.trim()) {
      onSearch(query.trim());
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
        <Search size={20} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
};

export default SearchBar;