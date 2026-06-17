/**
 * Gift Prime Conversion - Service Detail Module
 * Individual service detail page functionality
 */

import { api } from '../../core/api.js';
import { store } from '../../core/store.js';

export default function initServiceDetail() {
    console.log('Service detail module initialized');
    
    // Get service slug from URL
    const path = window.location.pathname;
    const slug = path.split('/').pop();
    
    // Load service details
    loadService(slug);
}

async function loadService(slug) {
    try {
        const response = await api.get(`/services`);
        if (response.success) {
            const service = response.data.find(s => s.slug === slug);
            if (service) {
                store.setCurrentService(service);
                renderService(service);
            } else {
                console.error('Service not found');
            }
        }
    } catch (error) {
        console.error('Failed to load service:', error);
    }
}

function renderService(service) {
    // Update page title
    document.title = `${service.name} - Gift Prime Conversion`;
    
    // Render service details
    const serviceContainer = $('#service-detail');
    if (!serviceContainer) return;
    
    const subServicesHtml = service.sub_services.map(sub => `
        <li>${sub}</li>
    `).join('');
    
    const serviceHtml = `
        <div class="service-detail-header">
            <img src="${service.image}" alt="${service.name}" class="service-detail-image">
            <div class="service-detail-info">
                <h1 class="service-detail-title">${service.name}</h1>
                <p class="service-detail-description">${service.description}</p>
                <a href="/service-request" class="btn btn-primary">Request This Service</a>
            </div>
        </div>
        
        <div class="service-detail-content">
            <h2>About This Service</h2>
            <p>${service.details}</p>
            
            <h3>What We Offer</h3>
            <ul class="sub-services-list">
                ${subServicesHtml}
            </ul>
        </div>
    `;
    
    serviceContainer.innerHTML = serviceHtml;
}
