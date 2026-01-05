# Importing Required Modules
import uvicorn
from pathlib import Path
from dotenv import load_dotenv  
from fastapi import FastAPI,Request
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates

BASE_DIR = Path(__file__).resolve().parent

load_dotenv(dotenv_path=BASE_DIR / "secrets" / ".env")

from routes import routes_books

templates = Jinja2Templates(directory=str(BASE_DIR / "templates"))

builder = FastAPI()

builder.include_router(routes_books.books_router)

builder.mount("/static",StaticFiles(directory=str(BASE_DIR / "static")),name="static")

@builder.get("/")
async def root(request:Request):
    return templates.TemplateResponse("index.html",context={'request':request})



if __name__ == "__main__":
    uvicorn.run(app=builder,host="127.0.0.1",port=8000)