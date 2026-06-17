/**
 * Gift Prime Conversion - Career Module
 * Job application form functionality
 */

import { api } from '../../core/api.js';

export default function initCareer() {
    console.log('Career module initialized');
    
    // Load services for dropdown
    loadServices();
    
    // Setup form submission
    setupForm();
    
    // Setup file upload
    setupFileUpload();
}

async function loadServices() {
    try {
        const response = await api.get('/services');
        if (response.success) {
            const serviceSelect = $('#service-interest-select');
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
    const form = $('#career-form');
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
            service_interest: formData.get('service_interest')
        };
        
        // Handle CV file
        const cvFile = formData.get('cv');
        if (cvFile && cvFile.size > 0) {
            const reader = new FileReader();
            reader.onload = async (e) => {
                data.cv_data = e.target.result;
                await submitApplication(data);
            };
            reader.readAsDataURL(cvFile);
        } else {
            await submitApplication(data);
        }
    });
}

async function submitApplication(data) {
    try {
        const response = await api.post('/job-applications', data);
        if (response.success) {
            showSuccess('Job application submitted successfully!');
            const form = $('#career-form');
            if (form) form.reset();
        } else {
            showError(response.message || 'Failed to submit job application');
        }
    } catch (error) {
        console.error('Failed to submit application:', error);
        showError('Failed to submit job application. Please try again.');
    }
}

function setupFileUpload() {
    const cvInput = $('#cv-input');
    const cvFileName = $('#cv-filename');
    
    if (cvInput && cvFileName) {
        cvInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                cvFileName.textContent = e.target.files[0].name;
            } else {
                cvFileName.textContent = '';
            }
        });
    }
}

function showSuccess(message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success';
    alertDiv.textContent = message;
    
    const form = $('#career-form');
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
    
    const form = $('#career-form');
    if (form) {
        form.parentNode.insertBefore(alertDiv, form);
        
        setTimeout(() => {
            alertDiv.remove();
        }, 5000);
    }
}
