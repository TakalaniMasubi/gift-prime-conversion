/**
 * Gift Prime Conversion - API Module
 * Centralized API calling mechanism
 */

import { http } from './http.js';
import { pubsub } from './pubsub.js';

export class Api {
    constructor() {
        this.baseUrl = '/api';
    }

    /**
     * Make a GET request
     * @param {string} endpoint - API endpoint
     * @returns {Promise} Response data
     */
    async get(endpoint) {
        try {
            const response = await http.get(`${this.baseUrl}${endpoint}`);
            pubsub.emit('api:success', { method: 'GET', endpoint });
            return response;
        } catch (error) {
            pubsub.emit('api:error', { method: 'GET', endpoint, error });
            throw error;
        }
    }

    /**
     * Make a POST request
     * @param {string} endpoint - API endpoint
     * @param {object} data - Request data
     * @returns {Promise} Response data
     */
    async post(endpoint, data) {
        try {
            const response = await http.post(`${this.baseUrl}${endpoint}`, data);
            pubsub.emit('api:success', { method: 'POST', endpoint, data });
            return response;
        } catch (error) {
            pubsub.emit('api:error', { method: 'POST', endpoint, error });
            throw error;
        }
    }

    /**
     * Make a PUT request
     * @param {string} endpoint - API endpoint
     * @param {object} data - Request data
     * @returns {Promise} Response data
     */
    async put(endpoint, data) {
        try {
            const response = await http.put(`${this.baseUrl}${endpoint}`, data);
            pubsub.emit('api:success', { method: 'PUT', endpoint, data });
            return response;
        } catch (error) {
            pubsub.emit('api:error', { method: 'PUT', endpoint, error });
            throw error;
        }
    }

    /**
     * Make a DELETE request
     * @param {string} endpoint - API endpoint
     * @returns {Promise} Response data
     */
    async delete(endpoint) {
        try {
            const response = await http.delete(`${this.baseUrl}${endpoint}`);
            pubsub.emit('api:success', { method: 'DELETE', endpoint });
            return response;
        } catch (error) {
            pubsub.emit('api:error', { method: 'DELETE', endpoint, error });
            throw error;
        }
    }
}
