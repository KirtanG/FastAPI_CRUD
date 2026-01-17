from pydantic import BaseModel
from typing import Optional
from datetime import datetime,date
from decimal import Decimal

class BookBase(BaseModel):
    title: str
    author: str
    price: Decimal
    in_stock: bool = True
    rating: Optional[float] = None
    published_date: Optional[date] = None

class BookCreate(BookBase):
    pass

class BookUpdate(BaseModel):
    title: Optional[str] = None
    author: Optional[str] = None
    price: Optional[Decimal] = None
    in_stock: Optional[bool] = None
    rating: Optional[float] = None
    published_date: Optional[date] = None   

class BookResponse(BookBase):
    id: int
    last_updated: Optional[datetime] = None

    class Config:
        from_attributes = True  # Pydantic v2
