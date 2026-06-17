/**
 * Gift Prime Conversion - PubSub Module
 * Publish/Subscribe event system for frontend module communication
 */

export class PubSub {
    constructor() {
        this.events = {};
    }

    /**
     * Subscribe to an event
     * @param {string} event - Event name
     * @param {Function} callback - Callback function
     */
    on(event, callback) {
        if (!this.events[event]) {
            this.events[event] = [];
        }
        this.events[event].push(callback);
    }

    /**
     * Unsubscribe from an event
     * @param {string} event - Event name
     * @param {Function} callback - Callback function
     */
    off(event, callback) {
        if (!this.events[event]) {
            return;
        }
        this.events[event] = this.events[event].filter(cb => cb !== callback);
    }

    /**
     * Publish an event
     * @param {string} event - Event name
     * @param {*} data - Event data
     */
    emit(event, data) {
        if (!this.events[event]) {
            return;
        }
        this.events[event].forEach(callback => {
            callback(data);
        });
    }

    /**
     * Clear all event subscriptions
     */
    clear() {
        this.events = {};
    }
}

export const pubsub = new PubSub();
