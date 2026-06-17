/**
 * Gift Prime Conversion - Frontend Entry Point
 * Boots the application, initializes router and modules
 */

import { Router } from './core/router.js';
import { Api } from './core/api.js';
import { PubSub } from './core/pubsub.js';
import { Store } from './core/store.js';

// Initialize core systems
const router = new Router();
const api = new Api();
const pubsub = new PubSub();
const store = new Store();

// Register route handlers
router.register('/', () => import('./modules/home/home.js'));
router.register('/about', () => import('./modules/about/about.js'));
router.register('/services', () => import('./modules/service/service.js'));
router.register('/services/:slug', () => import('./modules/service/service-detail.js'));
router.register('/quote', () => import('./modules/quote/quote.js'));
router.register('/service-request', () => import('./modules/service-request/service-request.js'));
router.register('/careers', () => import('./modules/career/career.js'));
router.register('/reviews', () => import('./modules/review/review.js'));
router.register('/contact', () => import('./modules/contact/contact.js'));

// Boot the application
document.addEventListener('DOMContentLoaded', () => {
    console.log('Gift Prime Conversion - Application Booted');
    console.log('Clean environment gives peace of mind');
    
    // Initialize router
    router.init();
    
    // Register service worker for PWA
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('Service Worker registered:', registration);
            })
            .catch((error) => {
                console.log('Service Worker registration failed:', error);
            });
    }
});

// Export core systems for use in modules
export { router, api, pubsub, store };
