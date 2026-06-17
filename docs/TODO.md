# TODO.md

## Development Tasks and Roadmap

This document tracks all development tasks, features, and improvements for the Gift Prime Conversion Website.

---

## Phase 1: Core Infrastructure ✅

- [x] Create project folder structure
- [x] Set up root configuration files (.htaccess, composer.json, package.json, .gitignore)
- [x] Create bootstrap folder with app.php
- [x] Create config folder with app.php and storage.php
- [x] Create routes folder with web.php and api.php
- [x] Create storage folder with JSON data files
- [x] Create app/Http/Controllers folder structure
- [x] Create all web controllers (Home, About, Service, Quote, ServiceRequest, Career, Review, Contact)
- [x] Create all API controllers (Service, Quote, ServiceRequest, JobApplication, Review, Contact)
- [x] Create initial services.json with all 6 services
- [x] Create empty JSON files for quotes, service_requests, job_applications, reviews, contacts
- [x] Create comprehensive documentation (README, PROJECT-STRUCTURE, API-SPEC, DATA-MODEL-SPEC)

---

## Phase 2: Frontend Development (In Progress)

### Core Frontend
- [ ] Create resources/js/app.js entry point
- [ ] Create resources/js/core/router.js
- [ ] Create resources/js/core/api.js
- [ ] Create resources/js/core/http.js
- [ ] Create resources/js/core/pubsub.js
- [ ] Create resources/js/core/store.js
- [ ] Create resources/js/utils/dom.js
- [ ] Create resources/js/utils/format.js

### View Modules
- [ ] Create resources/js/modules/home/home.js
- [ ] Create resources/js/modules/about/about.js
- [ ] Create resources/js/modules/service/service.js
- [ ] Create resources/js/modules/quote/quote.js
- [ ] Create resources/js/modules/service-request/service-request.js
- [ ] Create resources/js/modules/career/career.js
- [ ] Create resources/js/modules/review/review.js
- [ ] Create resources/js/modules/contact/contact.js

### Views
- [ ] Create resources/views/home.php
- [ ] Create resources/views/about.php
- [ ] Create resources/views/services.php
- [ ] Create resources/views/service-detail.php
- [ ] Create resources/views/quote.php
- [ ] Create resources/views/service-request.php
- [ ] Create resources/views/careers.php
- [ ] Create resources/views/reviews.php
- [ ] Create resources/views/contact.php

### Styling
- [ ] Create public/css/app.css
- [ ] Implement responsive design
- [ ] Add company branding (blue color scheme)
- [ ] Create navigation with blue highlighted tabs
- [ ] Style all forms with proper validation
- [ ] Add animations and transitions

---

## Phase 3: Public Assets

### Images
- [ ] Add company logo (MME logo from WhatsApp image)
- [ ] Add service images (AI-generated or Unsplash)
- [ ] Add about us image
- [ ] Add PWA icons

### PWA
- [ ] Create public/manifest.json
- [ ] Create public/sw.js (service worker)
- [ ] Test PWA installation
- [ ] Test offline functionality

---

## Phase 4: Form Implementation

### Quote Request Form
- [ ] Create quote request form UI
- [ ] Implement form validation
- [ ] Connect to API endpoint
- [ ] Add success/error handling
- [ ] Add email notification (optional)

### Service Request Form
- [ ] Create service request form UI
- [ ] Implement service selection dropdown
- [ ] Implement frequency selection (one-time, daily, weekly, bi-weekly, monthly, other)
- [ ] Add "other" frequency text input
- [ ] Implement form validation
- [ ] Connect to API endpoint
- [ ] Add success/error handling

### Job Application Form
- [ ] Create job application form UI
- [ ] Implement service interest selection
- [ ] Implement CV file upload
- [ ] Add file validation (PDF, DOC, DOCX)
- [ ] Implement form validation
- [ ] Connect to API endpoint
- [ ] Add success/error handling

### Review Form
- [ ] Create review form UI
- [ ] Implement star rating system
- [ ] Implement form validation
- [ ] Connect to API endpoint
- [ ] Add success/error handling

### Contact Form
- [ ] Create contact form UI
- [ ] Implement form validation
- [ ] Connect to API endpoint
- [ ] Add success/error handling

---

## Phase 5: Navigation and Layout

### Navigation
- [ ] Create navigation bar with company name "Gift Prime Conversion"
- [ ] Add subtitle "Cleaning Service"
- [ ] Highlight tabs in blue
- [ ] Add navigation items: Home, About, Services, Booking, Careers, Reviews, Contact
- [ ] Remove "News and Insights" (as per requirements)
- [ ] Replace "Join our team" with "Apply for a job"
- [ ] Implement mobile hamburger menu
- [ ] Add smooth scrolling

### Layout
- [ ] Create header with navigation
- [ ] Create footer with contact information
- [ ] Add company slogan "Clean environment gives peace of mind"
- [ ] Add contact details (079 980 9793, 076 617 1350, Ayanda9971@gmail.com)
- [ ] Add social media links (optional)

---

## Phase 6: Content Implementation

### Home Page
- [ ] Create hero section with company name and slogan
- [ ] Add service overview with images
- [ ] Add "Request for Quote" CTA
- [ ] Add reviews section
- [ ] Add contact information

### About Us Page
- [ ] Add company description
- [ ] Add "Welcome to Gift Prime Conversion" section
- [ ] Add company image
- [ ] Add "Our Solution" section
- [ ] List all services with images
- [ ] Add "Why Choose Us" section
- [ ] Add location information

### Services Page
- [ ] List all 6 services with images
- [ ] Add tap/click to show details
- [ ] Implement service detail modal or page
- [ ] Add sub-services for each service

### Reviews Page
- [ ] Display approved reviews
- [ ] Add rating display
- [ ] Add review submission form
- [ ] Implement review approval system (admin)

### Contact Page
- [ ] Display contact information
- [ ] Add contact form
- [ ] Add map integration (optional)
- [ ] Add WhatsApp integration (optional)

---

## Phase 7: Testing

### Unit Testing
- [ ] Test all controllers
- [ ] Test all services
- [ ] Test all models
- [ ] Test API endpoints

### Integration Testing
- [ ] Test form submissions
- [ ] Test file uploads
- [ ] Test API responses
- [ ] Test routing

### User Testing
- [ ] Test on desktop browsers
- [ ] Test on mobile devices
- [ ] Test form validation
- [ ] Test responsive design

---

## Phase 8: Deployment

### Pre-Deployment
- [ ] Review all code
- [ ] Optimize images
- [ ] Minify CSS and JS
- [ ] Test all functionality
- [ ] Security audit

### Deployment
- [ ] Set up hosting environment
- [ ] Configure domain
- [ ] Set up SSL certificate
- [ ] Deploy files
- [ ] Test live site
- [ ] Monitor performance

---

## Phase 9: Maintenance and Improvements

### Post-Launch
- [ ] Monitor site performance
- [ ] Fix bugs as they arise
- [ ] Add analytics tracking
- [ ] Implement backup system
- [ ] Create admin panel for managing submissions

### Future Enhancements
- [ ] Add user authentication
- [ ] Add customer dashboard
- [ ] Add online payment integration
- [ ] Add SMS notifications
- [ ] Add email marketing integration
- [ ] Add live chat support
- [ ] Add multi-language support

---

## Priority Tasks

### High Priority
1. Complete frontend core modules (router, api, http, pubsub, store)
2. Create all view files
3. Implement navigation with blue highlighted tabs
4. Create and style all forms
5. Add company logo and branding

### Medium Priority
1. Implement PWA functionality
2. Add form validation
3. Test on mobile devices
4. Add animations and transitions

### Low Priority
1. Add analytics tracking
2. Implement admin panel
3. Add social media integration
4. Add map integration

---

## Notes

- All services must have images (AI-generated or Unsplash)
- Navigation tabs must be highlighted in blue
- Remove "News and Insights" from navigation
- Replace "Join our team" with "Apply for a job"
- Company slogan: "Clean environment gives peace of mind"
- Contact: 079 980 9793, 076 617 1350, Ayanda9971@gmail.com
- Location: Mpumalanga, South Africa
