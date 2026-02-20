// screens/NewsFeedScreen.jsx
import React, { useState } from 'react';
import {
  View,
  FlatList,
  RefreshControl,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useCombinedNews } from '../hooks/useCombinedNews';
import NewsCard from '../components/NewsCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

export default function NewsFeedScreen() {
  const navigation = useNavigation();
  const { news, loading, error, source, refetch } = useCombinedNews();
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState('all'); // all, local, live

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  const handlePressArticle = (article) => {
    if (article.isLive && article.url) {
      // Open live news in browser
      navigation.navigate('WebView', { url: article.url, title: article.source });
    } else {
      // Open local news in detail screen
      navigation.navigate('NewsDetail', { id: article.id });
    }
  };

  // Filter news based on selection
  const filteredNews = news.filter(item => {
    if (filter === 'all') return true;
    if (filter === 'local') return !item.isLive;
    if (filter === 'live') return item.isLive;
    return true;
  });

  if (loading && !refreshing) {
    return <LoadingSpinner message="Fetching latest news..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={refetch} />;
  }

  return (
    <View style={styles.container}>
      {/* Source Info Bar */}
      <View style={styles.sourceBar}>
        <Text style={styles.sourceText}>
          📰 {source.backend} Local  •  ⚡ {source.live} Live
        </Text>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        {[
          { key: 'all', label: 'All News' },
          { key: 'local', label: 'Local' },
          { key: 'live', label: 'Live' },
        ].map(item => (
          <TouchableOpacity
            key={item.key}
            style={[
              styles.filterTab,
              filter === item.key && styles.filterTabActive,
            ]}
            onPress={() => setFilter(item.key)}
          >
            <Text style={[
              styles.filterText,
              filter === item.key && styles.filterTextActive,
            ]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* News List */}
      {filteredNews.length === 0 ? (
        <EmptyState title="No articles found" />
      ) : (
        <FlatList
          data={filteredNews}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <NewsCard article={item} onPress={() => handlePressArticle(item)} />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={['#007AFF']}
              tintColor="#007AFF"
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
  sourceBar: {
    backgroundColor: '#FFF',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  sourceText: {
    fontSize: 12,
    color: '#888',
    textAlign: 'center',
  },
  filterContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    padding: 12,
    gap: 10,
  },
  filterTab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#F0F0F0',
    alignItems: 'center',
  },
  filterTabActive: {
    backgroundColor: '#007AFF',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  filterTextActive: {
    color: '#FFF',
  },
  listContent: {
    padding: 16,
  },
});