# PROJECT-STRUCTURE.md

## Purpose

This document defines the canonical folder and file structure for the Gift Prime Conversion Website.

All contributors must follow this structure. It is the reference for where things live.

---

## Guiding Principles

- Backend: Lightweight PHP, no framework
- Frontend: Vanilla JS SPA + PWA, no frontend frameworks
- All traffic routed through `index.php` via `.htaccess`
- Controllers grouped by domain — mirroring `resources/views/` structure
- `app.js` is the frontend entry point
- Frontend uses a centralized API module, a JS router, and a pub/sub event system
- JSON file storage for all data (no database required)

---

## Root Structure

```
/
├── .htaccess                   # Route all traffic to index.php
├── index.php                   # Application entry point
├── composer.json               # PHP autoloading (PSR-4)
│
├── app/                        # PHP application code
├── bootstrap/                  # App initialization
├── config/                     # Configuration files
├── routes/                     # Route definitions
├── resources/                  # Frontend assets and views
├── storage/                    # JSON data storage + logs
├── public/                     # Publicly accessible assets
└── docs/                       # All specification documents
```

---

## `.htaccess`

Handles all incoming traffic. Best practice rules:

```apache
RewriteEngine On

# Serve existing files and directories directly
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d

# Route everything else through index.php
RewriteRule ^ index.php [QSA,L]
```

All requests — API and web — pass through `index.php`.
The PHP router then resolves the route and determines response type.

---

## `app/` — PHP Application

```
app/
├── Http/
│   ├── Controllers/
│   │   ├── HomeController.php
│   │   ├── AboutController.php
│   │   ├── ServiceController.php
│   │   ├── QuoteController.php
│   │   ├── ServiceRequestController.php
│   │   ├── CareerController.php
│   │   ├── ReviewController.php
│   │   ├── ContactController.php
│   │   └── Api/
│   │       ├── ServiceController.php
│   │       ├── QuoteController.php
│   │       ├── ServiceRequestController.php
│   │       ├── JobApplicationController.php
│   │       ├── ReviewController.php
│   │       └── ContactController.php
│   └── Middleware/
│       └── AuthMiddleware.php
│
├── Services/
│   ├── ServiceService.php
│   ├── QuoteService.php
│   ├── ServiceRequestService.php
│   ├── JobApplicationService.php
│   ├── ReviewService.php
│   └── ContactService.php
│
├── Models/
│   ├── Service.php
│   ├── Quote.php
│   ├── ServiceRequest.php
│   ├── JobApplication.php
│   ├── Review.php
│   └── Contact.php
│
├── DTOs/
│   ├── Service/
│   │   ├── ServiceFullDTO.php
│   │   └── ServicePublicDTO.php
│   └── [one folder per entity with Full/Public DTOs]
│
└── Storage/
    └── JsonStore.php                  # JSON read/write abstraction
```

---

## `bootstrap/`

```
bootstrap/
└── app.php        # Initializes router, middleware stack, services
```

---

## `config/`

```
config/
├── app.php        # App name, environment, debug flag
└── storage.php    # JSON storage paths
```

---

## `routes/`

```
routes/
├── web.php        # UI routes (return HTML / SPA shell)
└── api.php        # API routes (return JSON)
```

### Route grouping convention

```php
// api.php — example structure
Route::group('/api/services', Api\ServiceController::class);
Route::group('/api/quotes', Api\QuoteController::class);
Route::group('/api/service-requests', Api\ServiceRequestController::class);
Route::group('/api/job-applications', Api\JobApplicationController::class);
Route::group('/api/reviews', Api\ReviewController::class);
Route::group('/api/contact', Api\ContactController::class);
```

---

## `storage/`

```
storage/
├── data/
│   ├── services.json
│   ├── quotes.json
│   ├── service_requests.json
│   ├── job_applications.json
│   ├── reviews.json
│   └── contacts.json
└── logs/
    └── app.log
```

---

## `resources/` — Frontend

```
resources/
└── js/
    ├── app.js                          # Entry point — boots router, registers modules
    │
    ├── core/
    │   ├── router.js                   # SPA client-side routing engine
    │   ├── api.js                      # Centralized API calling mechanism
    │   ├── http.js                     # Low-level HTTP request/response wrapper
    │   ├── pubsub.js                   # Pub/sub event system (frontend message bus)
    │   └── store.js                    # Lightweight client-side state store
    │
    ├── modules/
    │   ├── home/
    │   │   └── home.js
    │   ├── about/
    │   │   └── about.js
    │   ├── service/
    │   │   └── service.js
    │   ├── quote/
    │   │   └── quote.js
    │   ├── service-request/
    │   │   └── service-request.js
    │   ├── career/
    │   │   └── career.js
    │   ├── review/
    │   │   └── review.js
    │   └── contact/
    │       └── contact.js
    │
    └── utils/
        ├── dom.js                      # DOM helpers
        └── format.js                   # Date, currency, text formatters
```

---

## `public/`

```
public/
├── index.php           # Application entry point
├── manifest.json       # PWA web app manifest
├── sw.js               # Service worker (PWA offline support)
├── css/
│   └── app.css
└── assets/
    ├── images/         # Company logo, service images
    └── js/             # Frontend JS assets (moved from resources/js)
        ├── app.js
        ├── core/
        ├── modules/
        └── utils/
```

---

## Frontend Architecture Notes

### `app.js` — Entry Point

Responsibilities:
- Import and initialize `router.js`
- Import and initialize `pubsub.js`
- Register all route → module mappings
- Boot the application

### `core/api.js` — Centralized API Module

All HTTP calls to the backend go through this module. No module calls `fetch` directly.

Responsibilities:
- Attach auth token to every request (if implemented)
- Parse JSON responses using the standard response envelope
- Emit pub/sub events on success/error
- Handle errors globally

### `core/http.js` — HTTP Wrapper

Low-level wrapper around `fetch`. Used only by `api.js`.

Responsibilities:
- Build request with correct headers (`Content-Type`, `Accept`)
- Return raw response object
- Handle network-level errors

### `core/pubsub.js` — Event System

Lightweight publish/subscribe message bus for frontend module communication.

```js
// Subscribe
pubsub.on('service:created', (data) => { ... });

// Publish
pubsub.emit('service:created', { id: '...' });
```

Modules communicate via events — they do not call each other directly.

### `core/router.js` — SPA Router

Client-side routing engine.

Responsibilities:
- Map URL paths to view modules
- Handle browser history (`pushState`)
- Render the correct view on navigation
- Pass route params to view modules

### Controller ↔ View Mirroring

`app/Http/Controllers/` domain grouping mirrors `resources/views/` and `resources/js/modules/`:

| Domain | Controller | View | JS Module |
|---|---|---|---|
| Home | `HomeController.php` | `home/` | `modules/home/` |
| About | `AboutController.php` | `about/` | `modules/about/` |
| Service | `ServiceController.php` | `service/` | `modules/service/` |
| Quote | `QuoteController.php` | `quote/` | `modules/quote/` |
| Service Request | `ServiceRequestController.php` | `service-request/` | `modules/service-request/` |
| Career | `CareerController.php` | `career/` | `modules/career/` |
| Review | `ReviewController.php` | `review/` | `modules/review/` |
| Contact | `ContactController.php` | `contact/` | `modules/contact/` |
