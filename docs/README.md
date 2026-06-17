# Gift Prime Conversion - Professional Cleaning and Care Services Website

## Overview

Gift Prime Conversion is a professional service company based in Mpumalanga, South Africa, specializing in cleaning, nanny & babysitting, elderly care, laundry, yard maintenance, and pest control services.

**Company Slogan:** Clean environment gives peace of mind

## Project Information

- **Client:** Gift Prime Conversion
- **Developer:** Takalani Masubi Technologies
- **Project Type:** Professional Service Website
- **Location:** Mpumalanga, South Africa
- **Contact:** 
  - Phone: 079 980 9793, 076 617 1350
  - Email: Ayanda9971@gmail.com

## Services Offered

1. **Cleaning Services** - Flats, apartments, offices, warehouses, shopping malls, residential homes
2. **Nanny & Babysitting Services** - Hourly, full-time live-in, babysitting services
3. **Elderly Care Services** - Daily assistance, companionship, meal preparation, medication reminders
4. **Laundry Services** - Washing, ironing, folding for residential and commercial
5. **Yard Cleaning & Maintenance** - Lawn cleaning, waste removal, outdoor maintenance
6. **Pest Control** - Residential and commercial pest control services

## Key Features

### Website Sections
- **Home** - Hero section, services overview, reviews
- **About Us** - Company information with images
- **Our Solution** - Detailed service listings with images
- **Request for Quote** - Simple quote request form
- **Request for Service** - Detailed service request form with frequency options
- **Apply for Job** - Job application form with CV upload
- **Reviews** - Customer review system
- **Contact Us** - Contact information and form

### Form Features
- **Quote Request**: Name, email, phone, service selection, message
- **Service Request**: Name, surname, address, contact details, service selection, frequency (one-time, daily, weekly, bi-weekly, monthly, other), specific requirements
- **Job Application**: Name, surname, address, contact details, service interest, CV upload
- **Reviews**: Name, rating, review text
- **Contact**: Name, email, phone, message

## Technology Stack

- **Backend:** PHP 8.0+ (Lightweight, no framework)
- **Frontend:** Vanilla JavaScript SPA + PWA
- **Storage:** JSON files
- **Routing:** Custom PHP router
- **Styling:** Custom CSS with responsive design
- **Icons:** Lucide icons

## Project Structure

```
gift-prime-conversion/
├── .htaccess                   # Route all traffic to index.php
├── index.php                   # Application entry point
├── composer.json               # PHP autoloading (PSR-4)
├── package.json                # Node.js dependencies
├── .gitignore                  # Git ignore rules
├── app/                        # PHP application code
│   └── Http/
│       └── Controllers/        # Web and API controllers
├── bootstrap/                  # App initialization
├── config/                     # Configuration files
├── routes/                     # Route definitions
├── resources/                  # Frontend assets
├── storage/                    # JSON data storage + logs
├── public/                     # Publicly accessible assets
└── docs/                       # Documentation
```

## Getting Started

### Prerequisites
- PHP 8.0 or higher
- Composer (for autoloading)
- Web server (Apache/Nginx) or PHP built-in server

### Installation

1. Clone the repository
2. Run `composer install` to install dependencies
3. Configure the application in `config/app.php`
4. Set up storage permissions
5. Run the development server: `php -S localhost:8000 -t public`

### Development

```bash
# Start development server
php -S localhost:8000 -t public

# Or use npm script
npm run dev
```

## Documentation

- [PROJECT-STRUCTURE.md](PROJECT-STRUCTURE.md) - Detailed project structure
- [API-SPEC.md](API-SPEC.md) - API specification
- [DATA-MODEL-SPEC.md](DATA-MODEL-SPEC.md) - Data model specifications
- [DEPLOYMENT-CHECKLIST.md](DEPLOYMENT-CHECKLIST.md) - Deployment checklist
- [TODO.md](TODO.md) - Development tasks and roadmap

## Contact

For project inquiries:
- **Developer:** Takalani Masubi Technologies
- **Client:** Gift Prime Conversion
- **Email:** Ayanda9971@gmail.com
- **Phone:** 079 980 9793, 076 617 1350

## License

Proprietary - Gift Prime Conversion © 2026
