/**
 * Gift Prime Conversion - Quote Module
 * Quote request form functionality
 */

import { api } from '../../core/api.js';

export default function initQuote() {
    console.log('Quote module initialized');
    
    // Load services for dropdown
    loadServices();
    
    // Setup form submission
    setupForm();
}

async function loadServices() {
    try {
        const response = await api.get('/services');
        if (response.success) {
            const serviceSelect = $('#service-select');
            if (serviceSelect) {
                const options = response.data.map(service => 
                    `<option value="${service.id}">${service.name}</option>`
                ).join('');
                serviceSelect.innerHTML = '<option value="">Select a service</option>' + options;
            }
        }
    } catch (error) {
        console.error('Failed to load services:', error);
    }
}

function setupForm() {
    const form = $('#quote-form');
    if (!form) return;
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(form);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            service: formData.get('service'),
            message: formData.get('message')
        };
        
        try {
            const response = await api.post('/quotes', data);
            if (response.success) {
                showSuccess('Quote request submitted successfully!');
                form.reset();
            } else {
                showError(response.message || 'Failed to submit quote request');
            }
        } catch (error) {
            console.error('Failed to submit quote:', error);
            showError('Failed to submit quote request. Please try again.');
        }
    });
}

function showSuccess(message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success';
    alertDiv.textContent = message;
    
    const form = $('#quote-form');
    if (form) {
        form.parentNode.insertBefore(alertDiv, form);
        
        setTimeout(() => {
            alertDiv.remove();
        }, 5000);
    }
}

function showError(message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-error';
    alertDiv.textContent = message;
    
    const form = $('#quote-form');
    if (form) {
        form.parentNode.insertBefore(alertDiv, form);
        
        setTimeout(() => {
            alertDiv.remove();
        }, 5000);
    }
}
