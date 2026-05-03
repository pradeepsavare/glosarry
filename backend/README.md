# Backend for Glossary Order System

This backend is built with FastAPI and MySQL for the glossary order frontend.

## Setup

1. Create a MySQL database and user.
2. Copy `.env.example` to `.env` and update the values.
3. Install dependencies:
   ```bash
   python -m pip install -r requirements.txt
   ```
4. Start the backend:
   ```bash
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

## API

- `POST /auth/register`
- `POST /auth/login`
- `GET /glossary`
- `GET /glossary/{id}`
- `POST /glossary`
- `PUT /glossary/{id}`
- `DELETE /glossary/{id}`
- `GET /cart`
- `POST /cart`
- `DELETE /cart/{id}`
- `DELETE /cart`
- `POST /orders`
- `GET /orders/my`
- `GET /orders`

Admin access is required for glossary management and listing all orders.
