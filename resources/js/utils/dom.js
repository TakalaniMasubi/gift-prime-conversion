/**
 * Gift Prime Conversion - DOM Utilities
 * DOM helper functions
 */

/**
 * Get element by selector
 * @param {string} selector - CSS selector
 * @param {Element} parent - Parent element
 * @returns {Element|null} DOM element
 */
export function $(selector, parent = document) {
    return parent.querySelector(selector);
}

/**
 * Get all elements by selector
 * @param {string} selector - CSS selector
 * @param {Element} parent - Parent element
 * @returns {NodeList} DOM elements
 */
export function $$(selector, parent = document) {
    return parent.querySelectorAll(selector);
}

/**
 * Create element
 * @param {string} tag - HTML tag
 * @param {object} attributes - Element attributes
 * @param {string} content - Element content
 * @returns {Element} DOM element
 */
export function createElement(tag, attributes = {}, content = '') {
    const element = document.createElement(tag);
    
    Object.entries(attributes).forEach(([key, value]) => {
        if (key === 'className') {
            element.className = value;
        } else if (key === 'dataset') {
            Object.entries(value).forEach(([dataKey, dataValue]) => {
                element.dataset[dataKey] = dataValue;
            });
        } else {
            element.setAttribute(key, value);
        }
    });
    
    if (content) {
        element.textContent = content;
    }
    
    return element;
}

/**
 * Add event listener
 * @param {Element} element - DOM element
 * @param {string} event - Event name
 * @param {Function} handler - Event handler
 */
export function on(element, event, handler) {
    element.addEventListener(event, handler);
}

/**
 * Remove event listener
 * @param {Element} element - DOM element
 * @param {string} event - Event name
 * @param {Function} handler - Event handler
 */
export function off(element, event, handler) {
    element.removeEventListener(event, handler);
}

/**
 * Add class to element
 * @param {Element} element - DOM element
 * @param {string} className - Class name
 */
export function addClass(element, className) {
    element.classList.add(className);
}

/**
 * Remove class from element
 * @param {Element} element - DOM element
 * @param {string} className - Class name
 */
export function removeClass(element, className) {
    element.classList.remove(className);
}

/**
 * Toggle class on element
 * @param {Element} element - DOM element
 * @param {string} className - Class name
 */
export function toggleClass(element, className) {
    element.classList.toggle(className);
}

/**
 * Check if element has class
 * @param {Element} element - DOM element
 * @param {string} className - Class name
 * @returns {boolean} Has class
 */
export function hasClass(element, className) {
    return element.classList.contains(className);
}

/**
 * Set element content
 * @param {Element} element - DOM element
 * @param {string} content - Content
 */
export function setContent(element, content) {
    element.innerHTML = content;
}

/**
 * Get element content
 * @param {Element} element - DOM element
 * @returns {string} Content
 */
export function getContent(element) {
    return element.innerHTML;
}

/**
 * Show element
 * @param {Element} element - DOM element
 */
export function show(element) {
    element.style.display = '';
}

/**
 * Hide element
 * @param {Element} element - DOM element
 */
export function hide(element) {
    element.style.display = 'none';
}

/**
 * Scroll to element
 * @param {Element} element - DOM element
 * @param {object} options - Scroll options
 */
export function scrollTo(element, options = {}) {
    element.scrollIntoView({ behavior: 'smooth', ...options });
}
