// services/liveNewsApi.js
import axios from 'axios';

// ============================================
// YOUR NEWSAPI KEY
// ============================================
const API_KEY = '93329688926147509cddf7f27f217a84';

// ============================================
// HELPER FUNCTIONS
// ============================================
const formatDate = (dateString) => {
  if (!dateString) return 'Today';
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60));

    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;

    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return 'Today';
  }
};

// Transform article to our app format
const transformArticle = (article, index) => ({
  id: `live_${index}_${Date.now()}`,
  title: article.title || 'No Title',
  description: article.description || '',
  content: article.content || article.description || '',
  image: article.urlToImage || 'https://via.placeholder.com/800x400?text=News',
  source: article.source?.name || 'News',
  author: article.author || 'Reporter',
  date: formatDate(article.publishedAt),
  url: article.url,
  isLive: true,
});

// Filter out removed/invalid articles
const processArticles = (articles) => {
  if (!articles || !Array.isArray(articles)) {
    console.log('⚠️ No articles array received');
    return [];
  }

  const valid = articles.filter(
    (article) =>
      article &&
      article.title &&
      article.title !== '[Removed]' &&
      article.urlToImage
  );

  console.log(`✅ Processed: ${valid.length} valid out of ${articles.length} total`);

  return valid.map((article, index) => transformArticle(article, index));
};

// ============================================
// API FUNCTIONS - DIRECT URL CALLS
// ============================================

/**
 * Get Top Headlines - US Business News
 * URL: https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=API_KEY
 */
export const getTopHeadlines = async () => {
  const url = `https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=${API_KEY}`;
  
  console.log('📡 Fetching:', url);

  try {
    const response = await axios.get(url, { timeout: 15000 });
    
    console.log('✅ Status:', response.data.status);
    console.log('✅ Total Results:', response.data.totalResults);
    console.log('✅ Articles received:', response.data.articles?.length);

    return processArticles(response.data.articles);
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
    throw new Error(error.response?.data?.message || 'Failed to fetch news');
  }
};

/**
 * Get Top Headlines by Country & Category
 * URL: https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=API_KEY
 */
export const getHeadlinesByCountryCategory = async (country = 'us', category = 'general') => {
  const url = `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&apiKey=${API_KEY}`;
  
  console.log('📡 Fetching:', url);

  try {
    const response = await axios.get(url, { timeout: 15000 });
    
    console.log('✅ Status:', response.data.status);
    console.log('✅ Total Results:', response.data.totalResults);

    return processArticles(response.data.articles);
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
    throw new Error('Failed to fetch news');
  }
};

/**
 * Get Headlines by Source
 * URL: https://newsapi.org/v2/top-headlines?sources=techcrunch&apiKey=API_KEY
 */
export const getHeadlinesBySource = async (source = 'techcrunch') => {
  const url = `https://newsapi.org/v2/top-headlines?sources=${source}&apiKey=${API_KEY}`;
  
  console.log('📡 Fetching:', url);

  try {
    const response = await axios.get(url, { timeout: 15000 });
    
    console.log('✅ Status:', response.data.status);
    console.log('✅ Total Results:', response.data.totalResults);

    return processArticles(response.data.articles);
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
    throw new Error('Failed to fetch news');
  }
};

/**
 * Search Everything - By Query
 * URL: https://newsapi.org/v2/everything?q=tesla&sortBy=publishedAt&apiKey=API_KEY
 */
export const searchNews = async (query = 'technology') => {
  const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&sortBy=publishedAt&language=en&apiKey=${API_KEY}`;
  
  console.log('📡 Searching:', url);

  try {
    const response = await axios.get(url, { timeout: 15000 });
    
    console.log('✅ Status:', response.data.status);
    console.log('✅ Total Results:', response.data.totalResults);

    return processArticles(response.data.articles);
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
    throw new Error('Failed to search news');
  }
};

/**
 * Get News by Domain
 * URL: https://newsapi.org/v2/everything?domains=wsj.com&apiKey=API_KEY
 */
export const getNewsByDomain = async (domain = 'wsj.com') => {
  const url = `https://newsapi.org/v2/everything?domains=${domain}&apiKey=${API_KEY}`;
  
  console.log('📡 Fetching domain:', url);

  try {
    const response = await axios.get(url, { timeout: 15000 });
    
    console.log('✅ Status:', response.data.status);
    console.log('✅ Total Results:', response.data.totalResults);

    return processArticles(response.data.articles);
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
    throw new Error('Failed to fetch domain news');
  }
};

/**
 * Get News by Category (wrapper for easy use)
 * Categories: business, entertainment, general, health, science, sports, technology
 */
export const getLiveNewsByCategory = async (category = 'general') => {
  // Using 'us' country as it has more results
  return getHeadlinesByCountryCategory('us', category);
};

/**
 * Search Live News (wrapper)
 */
export const searchLiveNews = async (query) => {
  return searchNews(query);
};

// ============================================
// PREDEFINED POPULAR SOURCES
// ============================================
export const POPULAR_SOURCES = [
  { id: 'bbc-news', name: 'BBC News' },
  { id: 'cnn', name: 'CNN' },
  { id: 'techcrunch', name: 'TechCrunch' },
  { id: 'the-verge', name: 'The Verge' },
  { id: 'wired', name: 'Wired' },
  { id: 'espn', name: 'ESPN' },
  { id: 'bloomberg', name: 'Bloomberg' },
  { id: 'reuters', name: 'Reuters' },
];

export const CATEGORIES = [
  { id: 'general', name: 'General', emoji: '📰' },
  { id: 'business', name: 'Business', emoji: '💼' },
  { id: 'technology', name: 'Technology', emoji: '💻' },
  { id: 'sports', name: 'Sports', emoji: '⚽' },
  { id: 'entertainment', name: 'Entertainment', emoji: '🎬' },
  { id: 'health', name: 'Health', emoji: '🏥' },
  { id: 'science', name: 'Science', emoji: '🔬' },
];

// ============================================
// DEFAULT EXPORT
// ============================================
export default {
  getTopHeadlines,
  getHeadlinesByCountryCategory,
  getHeadlinesBySource,
  searchNews,
  getNewsByDomain,
  getLiveNewsByCategory,
  searchLiveNews,
  POPULAR_SOURCES,
  CATEGORIES,
};