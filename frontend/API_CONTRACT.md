# Backend API Contract

This document describes the expected API structure for the frontend to work correctly.

## Authentication Endpoints

### Register User
```
POST /api/auth/register
Content-Type: application/json

Request:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response: 200 OK
{
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "USER"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Login User
```
POST /api/auth/login
Content-Type: application/json

Request:
{
  "email": "john@example.com",
  "password": "password123"
}

Response: 200 OK
{
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "USER"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}

Error: 401 Unauthorized
{
  "message": "Invalid credentials"
}
```

---

## Glossary Endpoints

### Get All Glossary Items
```
GET /api/glossary?page=1&limit=12
Authorization: Bearer {token}

Response: 200 OK
[
  {
    "id": 1,
    "title": "Photosynthesis",
    "description": "Process by which plants make food",
    "content": "Detailed content...",
    "category": "Biology",
    "price": 9.99,
    "status": "ACTIVE",
    "createdAt": "2024-01-15T10:00:00Z",
    "updatedAt": "2024-01-15T10:00:00Z"
  },
  ...
]
```

### Get Single Glossary Item
```
GET /api/glossary/{id}
Authorization: Bearer {token}

Response: 200 OK
{
  "id": 1,
  "title": "Photosynthesis",
  "description": "Process by which plants make food",
  "content": "Detailed content...",
  "category": "Biology",
  "price": 9.99,
  "status": "ACTIVE",
  "createdAt": "2024-01-15T10:00:00Z",
  "updatedAt": "2024-01-15T10:00:00Z"
}
```

### Create Glossary Item (Admin)
```
POST /api/admin/glossary
Authorization: Bearer {token}
Content-Type: application/json

Request:
{
  "title": "Photosynthesis",
  "description": "Process by which plants make food",
  "content": "Detailed content...",
  "category": "Biology",
  "price": 9.99,
  "status": "ACTIVE"
}

Response: 201 Created
{
  "id": 1,
  "title": "Photosynthesis",
  "description": "Process by which plants make food",
  "content": "Detailed content...",
  "category": "Biology",
  "price": 9.99,
  "status": "ACTIVE",
  "createdAt": "2024-01-15T10:00:00Z",
  "updatedAt": "2024-01-15T10:00:00Z"
}
```

### Update Glossary Item (Admin)
```
PUT /api/admin/glossary/{id}
Authorization: Bearer {token}
Content-Type: application/json

Request:
{
  "title": "Photosynthesis Updated",
  "description": "Process by which plants make food",
  "content": "Updated detailed content...",
  "category": "Biology",
  "price": 10.99,
  "status": "ACTIVE"
}

Response: 200 OK
{
  "id": 1,
  "title": "Photosynthesis Updated",
  "description": "Process by which plants make food",
  "content": "Updated detailed content...",
  "category": "Biology",
  "price": 10.99,
  "status": "ACTIVE",
  "createdAt": "2024-01-15T10:00:00Z",
  "updatedAt": "2024-01-16T10:00:00Z"
}
```

### Delete Glossary Item (Admin)
```
DELETE /api/admin/glossary/{id}
Authorization: Bearer {token}

Response: 200 OK
{
  "message": "Item deleted successfully"
}
```

---

## Cart Endpoints

### Add Item to Cart
```
POST /api/cart/add
Authorization: Bearer {token}
Content-Type: application/json

Request:
{
  "glossaryId": 1,
  "quantity": 2
}

Response: 200 OK
[
  {
    "id": 101,
    "glossaryId": 1,
    "title": "Photosynthesis",
    "glossaryTitle": "Photosynthesis",
    "description": "Process...",
    "glossaryDescription": "Process...",
    "price": 9.99,
    "quantity": 2
  },
  ...
]
```

### Get Cart
```
GET /api/cart
Authorization: Bearer {token}

Response: 200 OK
[
  {
    "id": 101,
    "glossaryId": 1,
    "title": "Photosynthesis",
    "glossaryTitle": "Photosynthesis",
    "description": "Process...",
    "glossaryDescription": "Process...",
    "price": 9.99,
    "quantity": 2
  },
  ...
]
```

### Remove Item from Cart
```
DELETE /api/cart/remove/{cartItemId}
Authorization: Bearer {token}

Response: 200 OK
[
  {
    "id": 102,
    "glossaryId": 2,
    "title": "Mitosis",
    "price": 8.99,
    "quantity": 1
  }
]
```

---

## Order Endpoints

### Place Order
```
POST /api/orders/place
Authorization: Bearer {token}
Content-Type: application/json

Request:
{
  "items": [
    {
      "glossaryId": 1,
      "quantity": 2
    },
    {
      "glossaryId": 2,
      "quantity": 1
    }
  ],
  "totalAmount": 38.97,
  "shippingAddress": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1 (555) 123-4567",
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001"
  },
  "paymentMethod": "CREDIT_CARD"
}

Response: 201 Created
{
  "id": 1001,
  "userId": 1,
  "items": [
    {
      "glossaryId": 1,
      "title": "Photosynthesis",
      "price": 9.99,
      "quantity": 2
    },
    {
      "glossaryId": 2,
      "title": "Mitosis",
      "price": 8.99,
      "quantity": 1
    }
  ],
  "totalAmount": 38.97,
  "status": "PENDING",
  "shippingAddress": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1 (555) 123-4567",
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001"
  },
  "paymentMethod": "CREDIT_CARD",
  "createdAt": "2024-01-15T10:00:00Z",
  "updatedAt": "2024-01-15T10:00:00Z"
}
```

### Get User Orders
```
GET /api/orders/my?page=1&limit=10
Authorization: Bearer {token}

Response: 200 OK
[
  {
    "id": 1001,
    "userId": 1,
    "items": [
      {
        "glossaryId": 1,
        "title": "Photosynthesis",
        "price": 9.99,
        "quantity": 2
      },
      {
        "glossaryId": 2,
        "title": "Mitosis",
        "price": 8.99,
        "quantity": 1
      }
    ],
    "totalAmount": 38.97,
    "status": "DELIVERED",
    "shippingAddress": {
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1 (555) 123-4567",
      "address": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001"
    },
    "paymentMethod": "CREDIT_CARD",
    "createdAt": "2024-01-15T10:00:00Z",
    "updatedAt": "2024-01-20T10:00:00Z",
    "orderDate": "2024-01-15T10:00:00Z"
  },
  ...
]
```

### Get All Orders (Admin)
```
GET /api/admin/orders?page=1&limit=20&status=PENDING
Authorization: Bearer {token}

Response: 200 OK
[
  {
    "id": 1001,
    "userId": 1,
    "items": [
      {
        "glossaryId": 1,
        "title": "Photosynthesis",
        "price": 9.99,
        "quantity": 2
      }
    ],
    "totalAmount": 38.97,
    "status": "PENDING",
    "shippingAddress": {
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1 (555) 123-4567",
      "address": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001"
    },
    "paymentMethod": "CREDIT_CARD",
    "createdAt": "2024-01-15T10:00:00Z",
    "updatedAt": "2024-01-15T10:00:00Z",
    "orderDate": "2024-01-15T10:00:00Z"
  },
  ...
]
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Invalid input provided"
}
```

### 401 Unauthorized
```json
{
  "message": "Token expired or invalid"
}
```

### 403 Forbidden
```json
{
  "message": "Admin access required"
}
```

### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Server error occurred"
}
```

---

## Important Notes

### Authentication
- All protected endpoints require `Authorization: Bearer {token}` header
- Token format: JWT token from login/register response
- Invalid/expired tokens return 401 Unauthorized

### Roles
- Users have role: "USER" or "user"
- Admins have role: "ADMIN" or "admin"
- Admin endpoints require ADMIN role

### Data Format
- All requests/responses use JSON
- Timestamps in ISO 8601 format
- Prices in decimal format (USD)
- Status values: PENDING, CONFIRMED, PROCESSING, SHIPPED, DELIVERED, CANCELLED, ACTIVE, INACTIVE

### Pagination
- `page` - Starting from 1
- `limit` - Items per page (default 10)
- Return empty array if no results

### Cart Operations
- Adding existing item should update quantity
- Cart must be fetched after add/remove to get updated state
- Cart persists per user account

### Order Status Flow
- PENDING → CONFIRMED → PROCESSING → SHIPPED → DELIVERED
- Orders can be CANCELLED at any point before DELIVERED

---

## CORS Configuration

Frontend runs on `http://localhost:5173`  
Backend should allow CORS from this origin:

```
Access-Control-Allow-Origin: http://localhost:5173
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Allow-Credentials: true
```

---

## Testing the API

Use the demo credentials:
- **Email:** admin@example.com
- **Password:** password123

This returns a user with role "ADMIN" to test admin features.

---

This API contract ensures the frontend works correctly with the backend.  
Implement all endpoints and response formats as specified.
