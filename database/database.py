import os
from typing import AsyncGenerator

from sqlalchemy.ext.asyncio import create_async_engine,AsyncSession,async_sessionmaker

DATABASE_URI = os.getenv("POSTGRES_URI")

if not DATABASE_URI:
    raise ValueError("DATABASE_URI is not set in environment variables.")

engine = create_async_engine(
    DATABASE_URI,
    pool_pre_ping=True
)

AsyncSessionLocal = async_sessionmaker(autocommit=False, autoflush=False, bind=engine, expire_on_commit=False)

async def get_db() -> AsyncGenerator[AsyncSession,None]:
    db = AsyncSessionLocal()
    try:
        yield db
    finally:
        await db.close()
        