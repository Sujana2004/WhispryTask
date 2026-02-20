# backend/main.py
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional, List
from datetime import datetime

from database import load_news, save_news, get_next_id
from schemas import NewsCreate, NewsResponse, NewsUpdate

app = FastAPI(
    title="News App API",
    description="Backend API for the News Application",
    version="1.0.0"
)

# CORS - Allow React Native to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============================================
# ENDPOINTS
# ============================================

@app.get("/")
def root():
    """API Health Check"""
    return {
        "status": "running",
        "message": "News API is active",
        "version": "1.0.0"
    }


@app.get("/news", response_model=List[NewsResponse])
def get_all_news(
    city: Optional[str] = Query(None, description="Filter by city name"),
    category: Optional[str] = Query(None, description="Filter by category"),
    limit: Optional[int] = Query(None, description="Limit number of results"),
    skip: int = Query(0, description="Skip first N results")
):
    """
    Get all news articles with optional filters
    
    - **city**: Filter news by city (e.g., Chirala, Vijayawada)
    - **category**: Filter by category (e.g., Technology, Sports)
    - **limit**: Maximum number of articles to return
    - **skip**: Number of articles to skip (for pagination)
    """
    news = load_news()
    
    # Filter by city
    if city:
        news = [item for item in news if item["city"].lower() == city.lower()]
    
    # Filter by category
    if category:
        news = [item for item in news if item["category"].lower() == category.lower()]
    
    # Sort by date (newest first)
    news = sorted(news, key=lambda x: x.get("date", ""), reverse=True)
    
    # Pagination
    if skip:
        news = news[skip:]
    if limit:
        news = news[:limit]
    
    return news


@app.get("/news/{news_id}", response_model=NewsResponse)
def get_news_by_id(news_id: int):
    """
    Get a single news article by ID
    
    - **news_id**: The unique ID of the news article
    """
    news = load_news()
    
    for item in news:
        if item["id"] == news_id:
            return item
    
    raise HTTPException(status_code=404, detail="News article not found")


@app.get("/cities", response_model=List[str])
def get_cities():
    """Get list of all available cities"""
    news = load_news()
    cities = list(set(item["city"] for item in news))
    return sorted(cities)


@app.get("/categories", response_model=List[str])
def get_categories():
    """Get list of all available categories"""
    news = load_news()
    categories = list(set(item["category"] for item in news))
    return sorted(categories)


@app.post("/news", response_model=NewsResponse, status_code=201)
def create_news(news_data: NewsCreate):
    """
    Create a new news article
    
    - **title**: Article title (required)
    - **description**: Short description (required)
    - **content**: Full article content (required)
    - **city**: City name (required)
    - **category**: Category name (required)
    - **image**: Image URL (optional)
    - **author**: Author name (optional, defaults to "Anonymous")
    """
    news = load_news()
    
    new_article = {
        "id": get_next_id(),
        "title": news_data.title,
        "description": news_data.description,
        "content": news_data.content,
        "city": news_data.city,
        "category": news_data.category,
        "image": news_data.image or "https://via.placeholder.com/800x400",
        "author": news_data.author or "Anonymous",
        "date": datetime.now().strftime("%Y-%m-%d"),
        "source": "Local News"
    }
    
    news.append(new_article)
    save_news(news)
    
    return new_article


@app.put("/news/{news_id}", response_model=NewsResponse)
def update_news(news_id: int, news_data: NewsUpdate):
    """Update an existing news article"""
    news = load_news()
    
    for i, item in enumerate(news):
        if item["id"] == news_id:
            # Update only provided fields
            if news_data.title:
                news[i]["title"] = news_data.title
            if news_data.description:
                news[i]["description"] = news_data.description
            if news_data.content:
                news[i]["content"] = news_data.content
            if news_data.city:
                news[i]["city"] = news_data.city
            if news_data.category:
                news[i]["category"] = news_data.category
            if news_data.image:
                news[i]["image"] = news_data.image
            
            save_news(news)
            return news[i]
    
    raise HTTPException(status_code=404, detail="News article not found")


@app.delete("/news/{news_id}")
def delete_news(news_id: int):
    """Delete a news article"""
    news = load_news()
    
    for i, item in enumerate(news):
        if item["id"] == news_id:
            deleted = news.pop(i)
            save_news(news)
            return {"message": "Article deleted successfully", "deleted": deleted}
    
    raise HTTPException(status_code=404, detail="News article not found")


# ============================================
# RUN SERVER
# ============================================
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)