# FastAPI Book Management System

## Purpose of this Project
This project is a RESTful web application designed to manage a collection of books. It demonstrates a full Create, Read, Update, and Delete (CRUD) workflow using modern web technologies. The application features a robust backend built with FastAPI and SQLAlchemy, interacting with a PostgreSQL database, and a responsive frontend powered by Bootstrap and jQuery.

The primary goal is to provide a user-friendly interface for:
- Adding new books with validation (Title, Author, Price, Rating, etc.).
- Viewing a list of all books in a dynamic table.
- Updating book details.
- Deleting books with confirmation dialogs.

## Libraries Used

### Python (Backend)
- **FastAPI**: A modern, fast (high-performance) web framework for building APIs.
- **Uvicorn**: An ASGI web server implementation for Python.
- **SQLAlchemy**: The Python SQL Toolkit and Object Relational Mapper (ORM).
- **Pydantic**: Data validation and settings management using Python type hints.
- **Jinja2**: A modern and designer-friendly templating language for Python.
- **python-dotenv**: Reads key-value pairs from a `.env` file and adds them to environment variables.
- **psycopg2-binary**: PostgreSQL database adapter for Python.

### JavaScript (Frontend)
- **jQuery**: A fast, small, and feature-rich JavaScript library.
- **Bootstrap 5**: The world’s most popular framework for building responsive, mobile-first sites.
- **SweetAlert2**: A beautiful, responsive, customizable replacement for JavaScript's popup boxes.
- **JustValidate**: A pervasive, framework-agnostic, lightweight form validation library.

## Steps to Run the Project

### Prerequisites
- Python 3.8+
- PostgreSQL Database installed and running.

### Installation & Setup

1.  **Clone the repository** (if not already present locally).

2.  **Set up a Virtual Environment** (Recommended):
    ```bash
    python -m venv .venv
    # Windows
    .venv\Scripts\activate
    # macOS/Linux
    source .venv/bin/activate
    ```

3.  **Install Dependencies**:
    Since there is no `requirements.txt` provided yet, install the necessary packages manually:
    ```bash
    pip install fastapi uvicorn sqlalchemy pydantic python-dotenv jinja2 psycopg2-binary
    ```

4.  **Database Configuration**:
    - Ensure you have a PostgreSQL database ready.
    - Navigate to the `secrets` directory.
    - Create or edit the `.env` file and add your database connection string:
      ```env
      POSTGRES_URI=postgresql://user:password@localhost:5432/your_db_name
      ```

5.  **Run the Application**:
    Navigate to the project root directory and execute the server script:
    ```bash
    python server.py
    ```
    Alternatively, you can run it directly with Uvicorn:
    ```bash
    uvicorn server:builder --reload
    ```

6.  **Access the Application**:
    Open your web browser and go to:
    `http://127.0.0.1:8000`
