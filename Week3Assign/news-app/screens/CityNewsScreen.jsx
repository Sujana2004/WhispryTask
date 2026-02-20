// screens/CityNewsScreen.jsx
import React, { useState } from 'react';
import {
  View,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useBackendNewsByCity, useCities } from '../hooks/useBackendNews';
import NewsCard from '../components/NewsCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

export default function CityNewsScreen() {
  const navigation = useNavigation();
  const { cities, loading: citiesLoading } = useCities();
  const [selectedCity, setSelectedCity] = useState(null);
  const { news, loading, error, refetch } = useBackendNewsByCity(selectedCity);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  const handlePressArticle = (article) => {
    navigation.navigate('NewsDetail', { id: article.id });
  };

  return (
    <View style={styles.container}>
      {/* City Selector */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          <Ionicons name="location" size={18} color="#007AFF" /> Select City
        </Text>
      </View>
      
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.citiesContainer}
        contentContainerStyle={styles.citiesContent}
      >
        {citiesLoading ? (
          <Text style={styles.loadingCities}>Loading cities...</Text>
        ) : (
          cities.map((city) => (
            <TouchableOpacity
              key={city}
              style={[
                styles.cityChip,
                selectedCity === city && styles.cityChipActive,
              ]}
              onPress={() => setSelectedCity(city)}
            >
              <Ionicons 
                name="location" 
                size={16} 
                color={selectedCity === city ? '#FFF' : '#666'} 
              />
              <Text style={[
                styles.cityText,
                selectedCity === city && styles.cityTextActive,
              ]}>
                {city}
              </Text>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      {/* Content */}
      {!selectedCity ? (
        <View style={styles.selectCityPrompt}>
          <Ionicons name="map-outline" size={60} color="#CCC" />
          <Text style={styles.selectCityText}>
            Select a city to see local news
          </Text>
        </View>
      ) : loading && !refreshing ? (
        <LoadingSpinner message={`Loading ${selectedCity} news...`} />
      ) : error ? (
        <ErrorMessage message={error} onRetry={refetch} />
      ) : news.length === 0 ? (
        <EmptyState 
          title={`No news for ${selectedCity}`}
          message="No articles available for this city yet."
        />
      ) : (
        <FlatList
          data={news}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <NewsCard article={item} onPress={() => handlePressArticle(item)} />
          )}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#FFF',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  citiesContainer: {
    backgroundColor: '#FFF',
    maxHeight: 70,
  },
  citiesContent: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 10,
  },
  loadingCities: {
    color: '#888',
    padding: 16,
  },
  cityChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#F0F0F0',
    borderRadius: 25,
    marginRight: 10,
    gap: 6,
  },
  cityChipActive: {
    backgroundColor: '#007AFF',
  },
  cityText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  cityTextActive: {
    color: '#FFF',
  },
  selectCityPrompt: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  selectCityText: {
    marginTop: 16,
    fontSize: 16,
    color: '#888',
  },
  listContent: {
    padding: 16,
  },
});