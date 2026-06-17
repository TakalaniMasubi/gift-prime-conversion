/**
 * Gift Prime Conversion - HTTP Module
 * Low-level HTTP request/response wrapper
 */

export class Http {
    /**
     * Make an HTTP request
     * @param {string} url - Request URL
     * @param {object} options - Request options
     * @returns {Promise} Response data
     */
    async request(url, options = {}) {
        const defaultOptions = {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            },
        };

        const mergedOptions = { ...defaultOptions, ...options };

        try {
            const response = await fetch(url, mergedOptions);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            return data;
        } catch (error) {
            console.error('HTTP request error:', error);
            throw error;
        }
    }

    /**
     * Make a GET request
     * @param {string} url - Request URL
     * @returns {Promise} Response data
     */
    async get(url) {
        return this.request(url, {
            method: 'GET',
        });
    }

    /**
     * Make a POST request
     * @param {string} url - Request URL
     * @param {object} data - Request data
     * @returns {Promise} Response data
     */
    async post(url, data) {
        return this.request(url, {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }

    /**
     * Make a PUT request
     * @param {string} url - Request URL
     * @param {object} data - Request data
     * @returns {Promise} Response data
     */
    async put(url, data) {
        return this.request(url, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    }

    /**
     * Make a DELETE request
     * @param {string} url - Request URL
     * @returns {Promise} Response data
     */
    async delete(url) {
        return this.request(url, {
            method: 'DELETE',
        });
    }
}

export const http = new Http();
