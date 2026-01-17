from typing import List

from fastapi import APIRouter,Depends,Query,HTTPException
from fastapi.responses import JSONResponse
from fastapi.encoders import jsonable_encoder 
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from database.database import get_db 
from models.book_model_pydantic import BookCreate,BookUpdate,BookResponse
from models.book_model_sqlalchemy import Book

books_router = APIRouter(
    prefix="/apps/books",
    tags=["Books"]
)

@books_router.get("/",response_model=List[BookResponse])
async def get_all_books( skip: int = Query(0, ge=0),limit: int = Query(10, gt=0, le=100),db:AsyncSession = Depends(get_db)):
    try:
        stmt = select(Book).offset(skip).limit(limit).order_by(Book.id)
        books_list =  await db.execute(stmt)
        books_list = jsonable_encoder(books_list.scalars().all())
        return JSONResponse(status_code=200,content={"success":True ,"data":books_list })
    except Exception as e:
        await db.rollback()
        raise HTTPException(status_code=500,detail=str(e))

@books_router.get("/{book_id}",response_model=BookResponse)
async def get_books(book_id:int,db:AsyncSession = Depends(get_db)):
    try:
        stmt = select(Book).filter(Book.id == book_id)
        book = await db.execute(stmt)
        book = jsonable_encoder(book.scalars().one_or_none())
        if book is None:
            raise HTTPException(status_code=404,detail=f"Book with id {book_id} doesn't exist!")
        return JSONResponse(status_code=200,content={"success":True,"data":book})
    except Exception as e:
        await db.rollback()
        raise HTTPException(status_code=500,detail=str(e))

@books_router.post("/",)
async def create_book(book:BookCreate,db:AsyncSession = Depends(get_db)):
    try:
        db_book = Book(**book.model_dump())
        db.add(db_book)
        await db.commit()
        return JSONResponse(status_code=201,content={"success":True , "message":"Book added successfully!" })
    except Exception as e:
        await db.rollback()
        raise HTTPException(status_code=500,detail=str(e))

@books_router.delete("/{book_id}")
async def delete_book(book_id:int,db:AsyncSession = Depends(get_db)):
    try:
        result = await db.execute(select(Book).where(Book.id == book_id))
        book = result.scalar_one_or_none()
        if book is None:
            raise HTTPException(status_code=404,detail=f"Book with id {book_id} doesn't exist!")
        await db.delete(book)
        await db.commit()
        return JSONResponse(status_code=200,content={"success":True , "message":"Book deleted successfully!" })
    except Exception as e:
        await db.rollback()
        raise HTTPException(status_code=500,detail=str(e))

@books_router.patch("/{book_id}")
async def update_book(book_id:int,book_update:BookUpdate,db:AsyncSession = Depends(get_db)):
    try:
        result = await db.execute(select(Book).where(Book.id == book_id))
        book = result.scalar_one_or_none()
        if book is None:
            raise HTTPException(status_code=404,detail=f"Book with id {book_id} doesn't exist!")
        update_data = book_update.model_dump(exclude_unset=True)
        for key,value in update_data.items():
            setattr(book,key,value)
        await db.commit()
        return JSONResponse(status_code=200,content={"success":True , "message":"Book updated successfully!" })
    except Exception as e:
        await db.rollback()
        raise HTTPException(status_code=500,detail=str(e))