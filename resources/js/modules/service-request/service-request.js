/**
 * Gift Prime Conversion - Service Request Module
 * Detailed service request form functionality
 */

import { api } from '../../core/api.js';

export default function initServiceRequest() {
    console.log('Service request module initialized');
    
    // Load services for dropdown
    loadServices();
    
    // Setup form submission
    setupForm();
    
    // Setup frequency selection
    setupFrequencySelection();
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
    const form = $('#service-request-form');
    if (!form) return;
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(form);
        const data = {
            name: formData.get('name'),
            surname: formData.get('surname'),
            address: formData.get('address'),
            phone: formData.get('phone'),
            email: formData.get('email'),
            service: formData.get('service'),
            frequency: formData.get('frequency'),
            specifics: formData.get('specifics')
        };
        
        try {
            const response = await api.post('/service-requests', data);
            if (response.success) {
                showSuccess('Service request submitted successfully!');
                form.reset();
            } else {
                showError(response.message || 'Failed to submit service request');
            }
        } catch (error) {
            console.error('Failed to submit service request:', error);
            showError('Failed to submit service request. Please try again.');
        }
    });
}

function setupFrequencySelection() {
    const frequencySelect = $('#frequency-select');
    const otherFrequencyInput = $('#other-frequency-input');
    
    if (frequencySelect && otherFrequencyInput) {
        frequencySelect.addEventListener('change', (e) => {
            if (e.target.value === 'other') {
                otherFrequencyInput.style.display = 'block';
                otherFrequencyInput.required = true;
            } else {
                otherFrequencyInput.style.display = 'none';
                otherFrequencyInput.required = false;
                otherFrequencyInput.value = '';
            }
        });
    }
}

function showSuccess(message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success';
    alertDiv.textContent = message;
    
    const form = $('#service-request-form');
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
    
    const form = $('#service-request-form');
    if (form) {
        form.parentNode.insertBefore(alertDiv, form);
        
        setTimeout(() => {
            alertDiv.remove();
        }, 5000);
    }
}
