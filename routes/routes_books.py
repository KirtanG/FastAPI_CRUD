import json
from typing import List

from fastapi import APIRouter,Depends,Query,HTTPException
from fastapi.responses import JSONResponse
from fastapi.encoders import jsonable_encoder 
from sqlalchemy.orm import Session

from database.database import get_db 
from models.book_model_pydantic import BookCreate,BookUpdate,BookResponse
from models.book_model_sqlalchemy import Book

books_router = APIRouter(
    prefix="/apps",
    tags=["Books"]
)

@books_router.get("/books/",response_model=List[BookResponse])
def get_all_books( skip: int = Query(0, ge=0),limit: int = Query(10, gt=0, le=100),db:Session = Depends(get_db)):
    try:
        books_list =  db.query(Book).order_by(Book.id).offset(skip).limit(limit).all()
        books_list = jsonable_encoder(books_list)
        return JSONResponse(status_code=200,content={"success":True ,"data":books_list })
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500,detail=str(e))

@books_router.get("/books/{book_id}",response_model=BookResponse)
def get_books(book_id:int,db:Session = Depends(get_db)):
    try:
        book =  db.query(Book).filter(Book.id == book_id).first()
        if book is None:
            raise HTTPException(status_code=404,detail=f"Book with id {book_id} doesn't exist!")
        return JSONResponse(status_code=200,content={"success":True,"data":book})
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500,detail=str(e))
    

    return book

@books_router.post("/create/",)
def create_book(book:BookCreate,db:Session = Depends(get_db)):
    try:
        new_book = Book(**book.model_dump())
        db.add(new_book)
        db.commit()
        db.refresh(new_book)
        return JSONResponse(status_code=201,content={"success":True , "message":"Book added successfully!" })
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500,detail=str(e))

@books_router.delete("/delete/{book_id}")
def delete_book(book_id:int,db:Session = Depends(get_db)):
    try:
        book = db.query(Book).filter(Book.id == book_id).first()
        if book is None:
            raise HTTPException(status_code=404,detail=f"Book with id {book_id} doesn't exist!")
        db.delete(book)
        db.commit()
        return JSONResponse(status_code=200,content={"success":True , "message":"Book deleted successfully!" })
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500,detail=str(e))

@books_router.patch("/update/{book_id}")
def update_book(book_id:int,book_update:BookUpdate,db:Session = Depends(get_db)):
    try:
        book = db.query(Book).filter(Book.id == book_id).first()
        if book is None:
            raise HTTPException(status_code=404,detail=f"Book with id {book_id} doesn't exist!")
        update_data = book_update.model_dump(exclude_unset=True)
        for key, value in update_data.items():
            setattr(book, key, value)
        db.add(book)
        db.commit()
        db.refresh(book)
        return JSONResponse(status_code=200,content={"success":True , "message":"Book updated successfully!" })
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500,detail=str(e))
