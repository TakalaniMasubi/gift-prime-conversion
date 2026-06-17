/**
 * Gift Prime Conversion - Home Module
 * Home page functionality
 */

import { api } from '../../core/api.js';
import { store } from '../../core/store.js';
import { $, $$, on, setContent } from '../../utils/dom.js';

export default function initHome() {
    console.log('Home module initialized');
    
    // Load services
    loadServices();
    
    // Load reviews
    loadReviews();
    
    // Setup event listeners
    setupEventListeners();
}

async function loadServices() {
    try {
        const response = await api.get('/services');
        if (response.success) {
            store.setServices(response.data);
            renderServices(response.data);
        }
    } catch (error) {
        console.error('Failed to load services:', error);
    }
}

async function loadReviews() {
    try {
        const response = await api.get('/reviews');
        if (response.success) {
            store.setReviews(response.data);
            renderReviews(response.data);
        }
    } catch (error) {
        console.error('Failed to load reviews:', error);
    }
}

function renderServices(services) {
    const servicesContainer = $('#services-grid');
    if (!servicesContainer) return;
    
    const servicesHtml = services.map(service => `
        <div class="card">
            <img src="${service.image}" alt="${service.name}" class="card-image">
            <h3 class="card-title">${service.name}</h3>
            <p class="card-description">${service.description}</p>
            <a href="/services/${service.slug}" class="btn btn-outline">Learn More</a>
        </div>
    `).join('');
    
    setContent(servicesContainer, servicesHtml);
}

function renderReviews(reviews) {
    const reviewsContainer = $('#reviews-grid');
    if (!reviewsContainer) return;
    
    const reviewsHtml = reviews.map(review => `
        <div class="card">
            <div class="review-rating">
                ${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}
            </div>
            <p class="review-text">${review.review}</p>
            <p class="review-author">- ${review.name}</p>
        </div>
    `).join('');
    
    setContent(reviewsContainer, reviewsHtml);
}

function setupEventListeners() {
    const quoteButtons = $$('.btn-quote');
    quoteButtons.forEach(button => {
        on(button, 'click', (e) => {
            e.preventDefault();
            window.location.href = '/quote';
        });
    });
}
