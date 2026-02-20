# backend/database.py
import json
from pathlib import Path

DATA_FILE = Path(__file__).parent / "news_data.json"

def load_news():
    """Load news from JSON file"""
    if DATA_FILE.exists():
        with open(DATA_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    return []

def save_news(news_list):
    """Save news to JSON file"""
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(news_list, f, indent=2, ensure_ascii=False)

def get_next_id():
    """Get next available ID"""
    news = load_news()
    if not news:
        return 1
    return max(item["id"] for item in news) + 1