import os
from typing import Generator

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker,Session

engine = create_engine(
    os.getenv("POSTGRES_URI"),
    pool_pre_ping=True
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def get_db() -> Generator[Session,None,None]:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
        