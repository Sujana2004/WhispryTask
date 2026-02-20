// screens/LiveNewsScreen.jsx
import React, { useState } from 'react';
import {
  View,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  Text,
  ScrollView,
  StyleSheet,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLiveNews, useLiveNewsByCategory } from '../hooks/useLiveNews';
import NewsCard from '../components/NewsCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

const CATEGORIES = [
  { id: 'general', label: '📰 General', icon: 'newspaper' },
  { id: 'business', label: '💼 Business', icon: 'briefcase' },
  { id: 'technology', label: '💻 Tech', icon: 'laptop' },
  { id: 'sports', label: '⚽ Sports', icon: 'football' },
  { id: 'entertainment', label: '🎬 Entertainment', icon: 'film' },
  { id: 'health', label: '🏥 Health', icon: 'medical' },
  { id: 'science', label: '🔬 Science', icon: 'flask' },
];

export default function LiveNewsScreen() {
  const [selectedCategory, setSelectedCategory] = useState('general');
  const { news, loading, error, refetch } = useLiveNewsByCategory(selectedCategory);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  const handlePressArticle = (article) => {
    if (article.url) {
      Linking.openURL(article.url);
    }
  };

  return (
    <View style={styles.container}>
      {/* Live Badge Header */}
      <View style={styles.liveHeader}>
        <View style={styles.liveDot} />
        <Text style={styles.liveText}>LIVE NEWS</Text>
        <Text style={styles.liveSubtext}>Powered by NewsAPI</Text>
      </View>

      {/* Category Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
        contentContainerStyle={styles.categoriesContent}
      >
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[
              styles.categoryTab,
              selectedCategory === cat.id && styles.categoryTabActive,
            ]}
            onPress={() => setSelectedCategory(cat.id)}
          >
            <Text style={[
              styles.categoryText,
              selectedCategory === cat.id && styles.categoryTextActive,
            ]}>
              {cat.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* News Content */}
      {loading && !refreshing ? (
        <LoadingSpinner message={`Loading ${selectedCategory} news...`} />
      ) : error ? (
        <ErrorMessage message={error} onRetry={refetch} />
      ) : news.length === 0 ? (
        <EmptyState 
          title="No live news available"
          message="Check back later for updates"
          icon="radio-outline"
        />
      ) : (
        <FlatList
          data={news}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <NewsCard article={item} onPress={() => handlePressArticle(item)} />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={['#FF3B30']}
              tintColor="#FF3B30"
            />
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
  liveHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    padding: 12,
    gap: 8,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF3B30',
  },
  liveText: {
    color: '#FF3B30',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1,
  },
  liveSubtext: {
    color: '#888',
    fontSize: 12,
    marginLeft: 'auto',
  },
  categoriesContainer: {
    backgroundColor: '#FFF',
    maxHeight: 60,
  },
  categoriesContent: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  categoryTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#F0F0F0',
    borderRadius: 20,
    marginRight: 8,
  },
  categoryTabActive: {
    backgroundColor: '#FF3B30',
  },
  categoryText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
  categoryTextActive: {
    color: '#FFF',
  },
  listContent: {
    padding: 16,
  },
});