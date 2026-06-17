/**
 * Gift Prime Conversion - About Module
 * About page functionality
 */

import { api } from '../../core/api.js';
import { store } from '../../core/store.js';

export default function initAbout() {
    console.log('About module initialized');
    
    // Load services for the "Our Solution" section
    loadServices();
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

function renderServices(services) {
    const servicesContainer = $('#about-services-grid');
    if (!servicesContainer) return;
    
    const servicesHtml = services.map(service => `
        <div class="card">
            <img src="${service.image}" alt="${service.name}" class="card-image">
            <h3 class="card-title">${service.name}</h3>
            <p class="card-description">${service.description}</p>
            <button class="btn btn-outline service-detail-btn" data-slug="${service.slug}">
                View Details
            </button>
        </div>
    `).join('');
    
    servicesContainer.innerHTML = servicesHtml;
    
    // Add event listeners for detail buttons
    const detailButtons = servicesContainer.querySelectorAll('.service-detail-btn');
    detailButtons.forEach(button => {
        button.addEventListener('click', () => {
            const slug = button.dataset.slug;
            window.location.href = `/services/${slug}`;
        });
    });
}
