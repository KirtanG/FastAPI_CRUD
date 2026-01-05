from pydantic import BaseModel
from typing import Optional
from datetime import datetime,date

class BookBase(BaseModel):
    title: str
    author: str
    price: float
    in_stock: bool = True
    rating: Optional[float] = None
    published_date: Optional[date] = None

class BookCreate(BookBase):
    pass

class BookUpdate(BaseModel):
    title: Optional[str] = None
    author: Optional[str] = None
    price: Optional[float] = None
    in_stock: Optional[bool] = None
    rating: Optional[float] = None
    published_date: Optional[date] = None   

class BookResponse(BookBase):
    id: int
    last_updated: Optional[datetime] = None

    class Config:
        from_attributes = True  # Pydantic v2
