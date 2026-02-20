# backend/schemas.py
from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class NewsBase(BaseModel):
    title: str
    description: str
    content: str
    city: str
    category: str
    image: Optional[str] = None
    author: Optional[str] = "Anonymous"

class NewsCreate(NewsBase):
    pass

class NewsResponse(NewsBase):
    id: int
    date: str
    source: str = "Local News"
    
    class Config:
        from_attributes = True

class NewsUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    content: Optional[str] = None
    city: Optional[str] = None
    category: Optional[str] = None
    image: Optional[str] = None