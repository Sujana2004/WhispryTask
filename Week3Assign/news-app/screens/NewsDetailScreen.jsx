// screens/NewsDetailScreen.jsx
import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  Dimensions,
  Share,
  TouchableOpacity,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useNewsDetail } from '../hooks/useBackendNews';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const { width } = Dimensions.get('window');

export default function NewsDetailScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { id } = route.params;
  const { article, loading, error, refetch } = useNewsDetail(id);

  const handleShare = async () => {
    if (!article) return;
    
    try {
      await Share.share({
        message: `${article.title}\n\nRead more on our News App!`,
        title: article.title,
      });
    } catch (error) {
      console.log('Share error:', error);
    }
  };

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={handleShare} style={{ marginRight: 16 }}>
          <Ionicons name="share-outline" size={24} color="#FFF" />
        </TouchableOpacity>
      ),
    });
  }, [navigation, article]);

  if (loading) {
    return <LoadingSpinner message="Loading article..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={refetch} />;
  }

  if (!article) {
    return <ErrorMessage message="Article not found" />;
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Image */}
      <Image
        source={{ uri: article.image }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.content}>
        {/* Category & Source */}
        <View style={styles.tagsContainer}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{article.category}</Text>
          </View>
          <View style={styles.sourceBadge}>
            <Ionicons name="newspaper" size={12} color="#666" />
            <Text style={styles.sourceText}>{article.source}</Text>
          </View>
        </View>

        {/* Title */}
        <Text style={styles.title}>{article.title}</Text>

        {/* Meta Info */}
        <View style={styles.metaContainer}>
          <View style={styles.metaItem}>
            <Ionicons name="location" size={16} color="#007AFF" />
            <Text style={styles.metaText}>{article.city}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="calendar" size={16} color="#007AFF" />
            <Text style={styles.metaText}>{article.date}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="person" size={16} color="#007AFF" />
            <Text style={styles.metaText}>{article.author}</Text>
          </View>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Description */}
        {article.description && (
          <Text style={styles.description}>{article.description}</Text>
        )}

        {/* Full Content */}
        <Text style={styles.body}>{article.content}</Text>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Thank you for reading! 📰
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  image: {
    width: width,
    height: 280,
    backgroundColor: '#E5E5E5',
  },
  content: {
    padding: 20,
  },
  tagsContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  categoryBadge: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  categoryText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  sourceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    gap: 4,
  },
  sourceText: {
    color: '#666',
    fontSize: 12,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1A1A1A',
    lineHeight: 34,
    marginBottom: 20,
  },
  metaContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 20,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 14,
    color: '#666',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E5E5',
    marginVertical: 20,
  },
  description: {
    fontSize: 18,
    color: '#444',
    fontStyle: 'italic',
    lineHeight: 28,
    marginBottom: 20,
    paddingLeft: 16,
    borderLeftWidth: 3,
    borderLeftColor: '#007AFF',
  },
  body: {
    fontSize: 17,
    color: '#333',
    lineHeight: 28,
  },
  footer: {
    marginTop: 40,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 16,
    color: '#888',
  },
});