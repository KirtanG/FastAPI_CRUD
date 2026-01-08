import os
from typing import Generator

from sqlalchemy.ext.asyncio import create_async_engine,AsyncSession
from sqlalchemy.orm import sessionmaker,Session

DATABASE_URI = os.getenv("POSTGRES_URI")

if not DATABASE_URI:
    raise ValueError("DATABASE_URI is not set in environment variables.")

engine = create_async_engine(
    DATABASE_URI,
    pool_pre_ping=True
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine, class = AsyncSession)

def get_db() -> Generator[Session,None,None]:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
        