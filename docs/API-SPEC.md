# API-SPEC.md

## Purpose

This document defines the API specification for the Gift Prime Conversion Website.

All API endpoints follow a consistent response format and error handling pattern.

---

## Response Format

All API responses follow this standard envelope:

```json
{
  "success": true|false,
  "data": { ... },
  "message": "Human-readable message",
  "errors": [ ... ]
}
```

### Success Response

```json
{
  "success": true,
  "data": { ... },
  "message": "Operation completed successfully"
}
```

### Error Response

```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Detailed error messages"]
}
```

---

## HTTP Status Codes

- `200 OK` - Successful GET, PUT, DELETE
- `201 Created` - Successful POST
- `400 Bad Request` - Invalid request data
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

---

## API Endpoints

### Services

#### GET /api/services

Get all services.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "cleaning",
      "name": "Cleaning Services",
      "slug": "cleaning",
      "description": "Professional cleaning services...",
      "icon": "sparkles",
      "image": "https://...",
      "details": "We clean flats & apartments...",
      "sub_services": ["Flats & apartments", "Offices & workplaces"]
    }
  ]
}
```

#### GET /api/services/{id}

Get a specific service by ID.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "cleaning",
    "name": "Cleaning Services",
    "slug": "cleaning",
    "description": "Professional cleaning services...",
    "icon": "sparkles",
    "image": "https://...",
    "details": "We clean flats & apartments...",
    "sub_services": ["Flats & apartments", "Offices & workplaces"]
  }
}
```

---

### Quotes

#### POST /api/quotes

Submit a quote request.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "079 980 9793",
  "service": "cleaning",
  "message": "I need a quote for office cleaning"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Quote request submitted successfully",
  "data": {
    "id": "unique_id",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "079 980 9793",
    "service": "cleaning",
    "message": "I need a quote for office cleaning",
    "created_at": "2026-06-17 10:00:00",
    "status": "pending"
  }
}
```

#### GET /api/quotes/{id}

Get a specific quote by ID.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "unique_id",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "079 980 9793",
    "service": "cleaning",
    "message": "I need a quote for office cleaning",
    "created_at": "2026-06-17 10:00:00",
    "status": "pending"
  }
}
```

---

### Service Requests

#### POST /api/service-requests

Submit a detailed service request.

**Request Body:**
```json
{
  "name": "John",
  "surname": "Doe",
  "address": "123 Main St, Mpumalanga",
  "phone": "079 980 9793",
  "email": "john@example.com",
  "service": "cleaning",
  "frequency": "weekly",
  "specifics": "Need cleaning every Tuesday morning"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Service request submitted successfully",
  "data": {
    "id": "unique_id",
    "name": "John",
    "surname": "Doe",
    "address": "123 Main St, Mpumalanga",
    "phone": "079 980 9793",
    "email": "john@example.com",
    "service": "cleaning",
    "frequency": "weekly",
    "specifics": "Need cleaning every Tuesday morning",
    "created_at": "2026-06-17 10:00:00",
    "status": "pending"
  }
}
```

#### GET /api/service-requests/{id}

Get a specific service request by ID.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "unique_id",
    "name": "John",
    "surname": "Doe",
    "address": "123 Main St, Mpumalanga",
    "phone": "079 980 9793",
    "email": "john@example.com",
    "service": "cleaning",
    "frequency": "weekly",
    "specifics": "Need cleaning every Tuesday morning",
    "created_at": "2026-06-17 10:00:00",
    "status": "pending"
  }
}
```

---

### Job Applications

#### POST /api/job-applications

Submit a job application.

**Request Body:**
```json
{
  "name": "Jane",
  "surname": "Smith",
  "address": "456 Oak Ave, Mpumalanga",
  "phone": "076 617 1350",
  "email": "jane@example.com",
  "service_interest": "cleaning",
  "cv_data": "base64_encoded_cv_or_url"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Job application submitted successfully",
  "data": {
    "id": "unique_id",
    "name": "Jane",
    "surname": "Smith",
    "address": "456 Oak Ave, Mpumalanga",
    "phone": "076 617 1350",
    "email": "jane@example.com",
    "service_interest": "cleaning",
    "cv_data": "base64_encoded_cv_or_url",
    "created_at": "2026-06-17 10:00:00",
    "status": "pending"
  }
}
```

#### GET /api/job-applications/{id}

Get a specific job application by ID.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "unique_id",
    "name": "Jane",
    "surname": "Smith",
    "address": "456 Oak Ave, Mpumalanga",
    "phone": "076 617 1350",
    "email": "jane@example.com",
    "service_interest": "cleaning",
    "cv_data": "base64_encoded_cv_or_url",
    "created_at": "2026-06-17 10:00:00",
    "status": "pending"
  }
}
```

---

### Reviews

#### GET /api/reviews

Get all approved reviews.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "unique_id",
      "name": "Customer Name",
      "rating": 5,
      "review": "Excellent service!",
      "created_at": "2026-06-17 10:00:00",
      "approved": true
    }
  ]
}
```

#### POST /api/reviews

Submit a review.

**Request Body:**
```json
{
  "name": "Customer Name",
  "rating": 5,
  "review": "Excellent service!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Review submitted successfully",
  "data": {
    "id": "unique_id",
    "name": "Customer Name",
    "rating": 5,
    "review": "Excellent service!",
    "created_at": "2026-06-17 10:00:00",
    "approved": false
  }
}
```

---

### Contact

#### POST /api/contact

Submit a contact form message.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "079 980 9793",
  "message": "I have a question about your services"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Message sent successfully",
  "data": {
    "id": "unique_id",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "079 980 9793",
    "message": "I have a question about your services",
    "created_at": "2026-06-17 10:00:00",
    "status": "pending"
  }
}
```

---

## Error Handling

All errors follow the standard error response format:

```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Detailed error message 1", "Detailed error message 2"]
}
```

### Common Errors

- **400 Bad Request** - Invalid or missing required fields
- **404 Not Found** - Resource not found
- **500 Internal Server Error** - Server-side error

---

## Rate Limiting

Currently no rate limiting is implemented. Consider adding for production.

---

## Authentication

Currently no authentication is required for public endpoints. Consider adding for admin endpoints in the future.
