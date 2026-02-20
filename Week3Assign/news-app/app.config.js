// app.config.js
export default {
  expo: {
    name: "NewsApp",
    slug: "news-app",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "light",
    splash: {
      image: "./assets/splash.png",
      resizeMode: "contain",
      backgroundColor: "#007AFF"
    },
    extra: {
      // Backend API (FastAPI)
      // Use your computer's IP for physical device testing
      backendUrl: "http://192.168.139.10:8000",  // Computer IP (Mine)
      
      // Live News API (NewsAPI.org)
      newsApiKey: '93329688926147509cddf7f27f217a84',  // from newsapi.org for development
      newsApiUrl: "https://newsapi.org/v2",
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#007AFF"
      }
    },
    ios: {
      supportsTablet: true
    }
  }
};