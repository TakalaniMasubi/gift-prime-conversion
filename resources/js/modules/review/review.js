/**
 * Gift Prime Conversion - Review Module
 * Customer review functionality
 */

import { api } from '../../core/api.js';

export default function initReview() {
    console.log('Review module initialized');
    
    // Load existing reviews
    loadReviews();
    
    // Setup form submission
    setupForm();
    
    // Setup star rating
    setupStarRating();
}

async function loadReviews() {
    try {
        const response = await api.get('/reviews');
        if (response.success) {
            renderReviews(response.data);
        }
    } catch (error) {
        console.error('Failed to load reviews:', error);
    }
}

function renderReviews(reviews) {
    const reviewsContainer = $('#reviews-container');
    if (!reviewsContainer) return;
    
    // Filter only approved reviews
    const approvedReviews = reviews.filter(review => review.approved);
    
    if (approvedReviews.length === 0) {
        reviewsContainer.innerHTML = '<p class="no-reviews">No reviews yet. Be the first to review us!</p>';
        return;
    }
    
    const reviewsHtml = approvedReviews.map(review => `
        <div class="review-card">
            <div class="review-header">
                <div class="review-rating">
                    ${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}
                </div>
                <span class="review-date">${new Date(review.created_at).toLocaleDateString()}</span>
            </div>
            <p class="review-text">${review.review}</p>
            <p class="review-author">- ${review.name}</p>
        </div>
    `).join('');
    
    reviewsContainer.innerHTML = reviewsHtml;
}

function setupForm() {
    const form = $('#review-form');
    if (!form) return;
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(form);
        const data = {
            name: formData.get('name'),
            rating: formData.get('rating') || 5,
            review: formData.get('review')
        };
        
        try {
            const response = await api.post('/reviews', data);
            if (response.success) {
                showSuccess('Review submitted successfully! It will be visible after approval.');
                form.reset();
                resetStarRating();
            } else {
                showError(response.message || 'Failed to submit review');
            }
        } catch (error) {
            console.error('Failed to submit review:', error);
            showError('Failed to submit review. Please try again.');
        }
    });
}

function setupStarRating() {
    const stars = $$('.star-rating');
    const ratingInput = $('#rating-input');
    
    stars.forEach((star, index) => {
        star.addEventListener('click', () => {
            const rating = index + 1;
            if (ratingInput) {
                ratingInput.value = rating;
            }
            updateStarDisplay(rating);
        });
        
        star.addEventListener('mouseenter', () => {
            updateStarDisplay(index + 1);
        });
        
        star.addEventListener('mouseleave', () => {
            const currentRating = ratingInput ? parseInt(ratingInput.value) : 0;
            updateStarDisplay(currentRating);
        });
    });
}

function updateStarDisplay(rating) {
    const stars = $$('.star-rating');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

function resetStarRating() {
    updateStarDisplay(0);
    const ratingInput = $('#rating-input');
    if (ratingInput) {
        ratingInput.value = 0;
    }
}

function showSuccess(message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success';
    alertDiv.textContent = message;
    
    const form = $('#review-form');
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
    
    const form = $('#review-form');
    if (form) {
        form.parentNode.insertBefore(alertDiv, form);
        
        setTimeout(() => {
            alertDiv.remove();
        }, 5000);
    }
}
