// hooks/useCombinedNews.js
import { useState, useEffect, useCallback } from 'react';
import { getAllNews } from '../services/api';
import { getTopHeadlines } from '../services/liveNewsApi';

// Hook: Combine backend + live news
export function useCombinedNews() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [source, setSource] = useState({
    backend: 0,
    live: 0,
  });

  const fetchAllNews = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch from both sources in parallel
      const [backendNews, liveNews] = await Promise.allSettled([
        getAllNews(),
        getTopHeadlines(),
      ]);

      let combinedNews = [];

      // Add backend news (mark as local)
      if (backendNews.status === 'fulfilled') {
        const localNews = backendNews.value.map(item => ({
          ...item,
          isLive: false,
        }));
        combinedNews = [...combinedNews, ...localNews];
      }

      // Add live news
      if (liveNews.status === 'fulfilled') {
        combinedNews = [...combinedNews, ...liveNews.value];
      }

      // Sort by date
      combinedNews.sort((a, b) => new Date(b.date) - new Date(a.date));

      setNews(combinedNews);
      setSource({
        backend: backendNews.status === 'fulfilled' ? backendNews.value.length : 0,
        live: liveNews.status === 'fulfilled' ? liveNews.value.length : 0,
      });

      // If both failed, throw error
      if (backendNews.status === 'rejected' && liveNews.status === 'rejected') {
        throw new Error('Failed to fetch news from all sources');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllNews();
  }, [fetchAllNews]);

  return { news, loading, error, source, refetch: fetchAllNews };
}