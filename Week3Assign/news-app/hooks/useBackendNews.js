// hooks/useBackendNews.js
import { useState, useEffect, useCallback } from 'react';
import { getAllNews, getNewsByCity, getNewsById, getCities } from '../services/api';

// Hook: Fetch all news from backend
export function useBackendNews() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchNews = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllNews();
      setNews(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch news from server');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  return { news, loading, error, refetch: fetchNews };
}

// Hook: Fetch news by city from backend
export function useBackendNewsByCity(city) {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchNews = useCallback(async () => {
    if (!city) {
      setNews([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await getNewsByCity(city);
      setNews(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch city news');
    } finally {
      setLoading(false);
    }
  }, [city]);

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  return { news, loading, error, refetch: fetchNews };
}

// Hook: Fetch single article by ID
export function useNewsDetail(id) {
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchArticle = useCallback(async () => {
    if (!id) return;

    try {
      setLoading(true);
      setError(null);
      const data = await getNewsById(id);
      setArticle(data);
    } catch (err) {
      setError(err.message || 'Article not found');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchArticle();
  }, [fetchArticle]);

  return { article, loading, error, refetch: fetchArticle };
}

// Hook: Fetch available cities
export function useCities() {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchCities() {
      try {
        setLoading(true);
        const data = await getCities();
        setCities(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchCities();
  }, []);

  return { cities, loading, error };
}