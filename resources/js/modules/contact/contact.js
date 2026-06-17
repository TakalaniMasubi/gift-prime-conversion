/**
 * Gift Prime Conversion - Contact Module
 * Contact form functionality
 */

import { api } from '../../core/api.js';

export default function initContact() {
    console.log('Contact module initialized');
    
    // Setup form submission
    setupForm();
}

function setupForm() {
    const form = $('#contact-form');
    if (!form) return;
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(form);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            message: formData.get('message')
        };
        
        try {
            const response = await api.post('/contact', data);
            if (response.success) {
                showSuccess('Message sent successfully! We will get back to you soon.');
                form.reset();
            } else {
                showError(response.message || 'Failed to send message');
            }
        } catch (error) {
            console.error('Failed to send message:', error);
            showError('Failed to send message. Please try again.');
        }
    });
}

function showSuccess(message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success';
    alertDiv.textContent = message;
    
    const form = $('#contact-form');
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
    
    const form = $('#contact-form');
    if (form) {
        form.parentNode.insertBefore(alertDiv, form);
        
        setTimeout(() => {
            alertDiv.remove();
        }, 5000);
    }
}
