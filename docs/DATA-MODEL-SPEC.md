# DATA-MODEL-SPEC.md

## Purpose

This document defines the data model specifications for the Gift Prime Conversion Website.

All data is stored in JSON files in the `storage/data/` directory.

---

## Data Storage Location

```
storage/data/
├── services.json
├── quotes.json
├── service_requests.json
├── job_applications.json
├── reviews.json
└── contacts.json
```

---

## Service Model

**File:** `storage/data/services.json`

**Schema:**
```json
{
  "id": "string (unique identifier)",
  "name": "string (service name)",
  "slug": "string (URL-friendly identifier)",
  "description": "string (short description)",
  "icon": "string (icon name for Lucide icons)",
  "image": "string (URL to service image)",
  "details": "string (detailed description)",
  "sub_services": ["array of sub-service names"]
}
```

**Example:**
```json
{
  "id": "cleaning",
  "name": "Cleaning Services",
  "slug": "cleaning",
  "description": "Professional cleaning services for residential and commercial spaces",
  "icon": "sparkles",
  "image": "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80",
  "details": "We clean flats & apartments, offices & workplaces, warehouses, shopping malls, residential homes, and any commercial or industrial buildings.",
  "sub_services": [
    "Flats & apartments",
    "Offices & workplaces",
    "Warehouses",
    "Shopping malls",
    "Residential homes",
    "Commercial buildings"
  ]
}
```

**Fields:**
- `id` (required): Unique identifier for the service
- `name` (required): Display name of the service
- `slug` (required): URL-friendly identifier for routing
- `description` (required): Short description for listings
- `icon` (required): Lucide icon name
- `image` (required): URL to service image
- `details` (required): Detailed description
- `sub_services` (required): Array of sub-service names

---

## Quote Model

**File:** `storage/data/quotes.json`

**Schema:**
```json
{
  "id": "string (unique identifier)",
  "name": "string (customer name)",
  "email": "string (customer email)",
  "phone": "string (customer phone)",
  "service": "string (service ID)",
  "message": "string (customer message)",
  "created_at": "string (ISO 8601 datetime)",
  "status": "string (pending, reviewed, approved, rejected)"
}
```

**Example:**
```json
{
  "id": "667a1b2c3d4e5f6",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "079 980 9793",
  "service": "cleaning",
  "message": "I need a quote for office cleaning",
  "created_at": "2026-06-17 10:00:00",
  "status": "pending"
}
```

**Fields:**
- `id` (required): Unique identifier for the quote
- `name` (required): Customer name
- `email` (required): Customer email address
- `phone` (required): Customer phone number
- `service` (required): Service ID requested
- `message` (optional): Additional message from customer
- `created_at` (required): Timestamp when quote was created
- `status` (required): Current status of the quote

**Status Values:**
- `pending`: Quote submitted, awaiting review
- `reviewed`: Quote has been reviewed
- `approved`: Quote approved
- `rejected`: Quote rejected

---

## Service Request Model

**File:** `storage/data/service_requests.json`

**Schema:**
```json
{
  "id": "string (unique identifier)",
  "name": "string (customer first name)",
  "surname": "string (customer last name)",
  "address": "string (customer address)",
  "phone": "string (customer phone)",
  "email": "string (customer email)",
  "service": "string (service ID)",
  "frequency": "string (one-time, daily, weekly, bi-weekly, monthly, other)",
  "specifics": "string (specific requirements)",
  "created_at": "string (ISO 8601 datetime)",
  "status": "string (pending, scheduled, in-progress, completed, cancelled)"
}
```

**Example:**
```json
{
  "id": "667a1b2c3d4e5f6",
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
```

**Fields:**
- `id` (required): Unique identifier for the request
- `name` (required): Customer first name
- `surname` (required): Customer last name
- `address` (required): Customer address
- `phone` (required): Customer phone number
- `email` (required): Customer email address
- `service` (required): Service ID requested
- `frequency` (required): Service frequency
- `specifics` (optional): Specific requirements or notes
- `created_at` (required): Timestamp when request was created
- `status` (required): Current status of the request

**Frequency Values:**
- `one-time`: Single service request
- `daily`: Daily service
- `weekly`: Weekly service
- `bi-weekly`: Every two weeks
- `monthly`: Monthly service
- `other`: Custom frequency (details in specifics)

**Status Values:**
- `pending`: Request submitted, awaiting review
- `scheduled`: Service scheduled
- `in-progress`: Service currently being performed
- `completed`: Service completed
- `cancelled`: Service cancelled

---

## Job Application Model

**File:** `storage/data/job_applications.json`

**Schema:**
```json
{
  "id": "string (unique identifier)",
  "name": "string (applicant first name)",
  "surname": "string (applicant last name)",
  "address": "string (applicant address)",
  "phone": "string (applicant phone)",
  "email": "string (applicant email)",
  "service_interest": "string (service ID of interest)",
  "cv_path": "string (path to uploaded CV)",
  "created_at": "string (ISO 8601 datetime)",
  "status": "string (pending, reviewed, interviewed, hired, rejected)"
}
```

**Example:**
```json
{
  "id": "667a1b2c3d4e5f6",
  "name": "Jane",
  "surname": "Smith",
  "address": "456 Oak Ave, Mpumalanga",
  "phone": "076 617 1350",
  "email": "jane@example.com",
  "service_interest": "cleaning",
  "cv_path": "storage/uploads/jane_smith_cv.pdf",
  "created_at": "2026-06-17 10:00:00",
  "status": "pending"
}
```

**Fields:**
- `id` (required): Unique identifier for the application
- `name` (required): Applicant first name
- `surname` (required): Applicant last name
- `address` (required): Applicant address
- `phone` (required): Applicant phone number
- `email` (required): Applicant email address
- `service_interest` (required): Service ID applicant is interested in
- `cv_path` (required): Path to uploaded CV file
- `created_at` (required): Timestamp when application was submitted
- `status` (required): Current status of the application

**Status Values:**
- `pending`: Application submitted, awaiting review
- `reviewed`: Application has been reviewed
- `interviewed`: Applicant has been interviewed
- `hired`: Applicant has been hired
- `rejected`: Application rejected

---

## Review Model

**File:** `storage/data/reviews.json`

**Schema:**
```json
{
  "id": "string (unique identifier)",
  "name": "string (reviewer name)",
  "rating": "number (1-5)",
  "review": "string (review text)",
  "created_at": "string (ISO 8601 datetime)",
  "approved": "boolean"
}
```

**Example:**
```json
{
  "id": "667a1b2c3d4e5f6",
  "name": "Customer Name",
  "rating": 5,
  "review": "Excellent service! Very professional.",
  "created_at": "2026-06-17 10:00:00",
  "approved": true
}
```

**Fields:**
- `id` (required): Unique identifier for the review
- `name` (required): Reviewer name
- `rating` (required): Rating from 1 to 5
- `review` (required): Review text
- `created_at` (required): Timestamp when review was submitted
- `approved` (required): Whether review is approved for display

**Rating Values:**
- `1`: Poor
- `2`: Below average
- `3`: Average
- `4`: Good
- `5`: Excellent

---

## Contact Model

**File:** `storage/data/contacts.json`

**Schema:**
```json
{
  "id": "string (unique identifier)",
  "name": "string (contact name)",
  "email": "string (contact email)",
  "phone": "string (contact phone)",
  "message": "string (message)",
  "created_at": "string (ISO 8601 datetime)",
  "status": "string (pending, responded, closed)"
}
```

**Example:**
```json
{
  "id": "667a1b2c3d4e5f6",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "079 980 9793",
  "message": "I have a question about your services",
  "created_at": "2026-06-17 10:00:00",
  "status": "pending"
}
```

**Fields:**
- `id` (required): Unique identifier for the contact
- `name` (required): Contact name
- `email` (required): Contact email address
- `phone` (optional): Contact phone number
- `message` (required): Contact message
- `created_at` (required): Timestamp when contact was submitted
- `status` (required): Current status of the contact

**Status Values:**
- `pending`: Contact submitted, awaiting response
- `responded`: Contact has been responded to
- `closed`: Contact conversation closed

---

## Data Relationships

### Service → Quote
- Quote references service by `service` ID
- One service can have many quotes

### Service → Service Request
- Service Request references service by `service` ID
- One service can have many service requests

### Service → Job Application
- Job Application references service by `service_interest` ID
- One service can have many job applications

---

## Data Validation Rules

### Service
- `id`: Must be unique, alphanumeric with hyphens
- `name`: Required, max 100 characters
- `slug`: Required, unique, URL-safe
- `description`: Required, max 500 characters
- `icon`: Required, valid Lucide icon name
- `image`: Required, valid URL
- `details`: Required, max 2000 characters
- `sub_services`: Required, array of strings

### Quote
- `name`: Required, max 100 characters
- `email`: Required, valid email format
- `phone`: Required, valid phone format
- `service`: Required, valid service ID
- `message`: Optional, max 1000 characters

### Service Request
- `name`: Required, max 100 characters
- `surname`: Required, max 100 characters
- `address`: Required, max 500 characters
- `phone`: Required, valid phone format
- `email`: Required, valid email format
- `service`: Required, valid service ID
- `frequency`: Required, valid frequency value
- `specifics`: Optional, max 1000 characters

### Job Application
- `name`: Required, max 100 characters
- `surname`: Required, max 100 characters
- `address`: Required, max 500 characters
- `phone`: Required, valid phone format
- `email`: Required, valid email format
- `service_interest`: Required, valid service ID
- `cv_path`: Required, valid file path

### Review
- `name`: Required, max 100 characters
- `rating`: Required, integer between 1 and 5
- `review`: Required, max 1000 characters

### Contact
- `name`: Required, max 100 characters
- `email`: Required, valid email format
- `phone`: Optional, valid phone format
- `message`: Required, max 1000 characters
