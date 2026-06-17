/**
 * Gift Prime Conversion - Service Module
 * Services listing page functionality
 */

import { api } from '../../core/api.js';
import { store } from '../../core/store.js';

export default function initService() {
    console.log('Services module initialized');
    
    // Load all services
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
    const servicesContainer = $('#services-list');
    if (!servicesContainer) return;
    
    const servicesHtml = services.map(service => `
        <div class="card service-card" data-slug="${service.slug}">
            <img src="${service.image}" alt="${service.name}" class="card-image">
            <div class="card-content">
                <h3 class="card-title">${service.name}</h3>
                <p class="card-description">${service.description}</p>
                <button class="btn btn-primary view-details-btn">View Details</button>
            </div>
        </div>
    `).join('');
    
    servicesContainer.innerHTML = servicesHtml;
    
    // Add event listeners for detail buttons
    const detailButtons = servicesContainer.querySelectorAll('.view-details-btn');
    detailButtons.forEach(button => {
        button.addEventListener('click', () => {
            const card = button.closest('.service-card');
            const slug = card.dataset.slug;
            window.location.href = `/services/${slug}`;
        });
    });
}
