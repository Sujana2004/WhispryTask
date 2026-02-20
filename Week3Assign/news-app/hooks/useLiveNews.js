// hooks/useLiveNews.js
import { useState, useEffect, useCallback } from 'react';
import { 
  getTopHeadlines, 
  getLiveNewsByCategory, 
  searchLiveNews 
} from '../services/liveNewsApi';

// Hook: Fetch top headlines
export function useLiveNews(country = 'in') {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchNews = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getTopHeadlines(country);
      setNews(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch live news');
    } finally {
      setLoading(false);
    }
  }, [country]);

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  return { news, loading, error, refetch: fetchNews };
}

// Hook: Fetch live news by category
export function useLiveNewsByCategory(category) {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchNews = useCallback(async () => {
    if (!category) return;

    try {
      setLoading(true);
      setError(null);
      const data = await getLiveNewsByCategory(category);
      setNews(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch category news');
    } finally {
      setLoading(false);
    }
  }, [category]);

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  return { news, loading, error, refetch: fetchNews };
}

// Hook: Search live news
export function useSearchLiveNews(query) {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchNews = useCallback(async (searchQuery) => {
    if (!searchQuery || searchQuery.trim().length < 2) {
      setNews([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await searchLiveNews(searchQuery);
      setNews(data);
    } catch (err) {
      setError(err.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (query) {
      searchNews(query);
    }
  }, [query, searchNews]);

  return { news, loading, error, searchNews };
}