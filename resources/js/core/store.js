/**
 * Gift Prime Conversion - Store Module
 * Lightweight client-side state store
 */

export class Store {
    constructor() {
        this.state = {
            services: [],
            reviews: [],
            currentService: null,
            user: null,
        };
        this.listeners = [];
    }

    /**
     * Get the current state
     * @returns {object} Current state
     */
    getState() {
        return this.state;
    }

    /**
     * Set state
     * @param {object} newState - New state object
     */
    setState(newState) {
        this.state = { ...this.state, ...newState };
        this.notify();
    }

    /**
     * Subscribe to state changes
     * @param {Function} callback - Callback function
     */
    subscribe(callback) {
        this.listeners.push(callback);
    }

    /**
     * Unsubscribe from state changes
     * @param {Function} callback - Callback function
     */
    unsubscribe(callback) {
        this.listeners = this.listeners.filter(cb => cb !== callback);
    }

    /**
     * Notify all subscribers
     */
    notify() {
        this.listeners.forEach(callback => callback(this.state));
    }

    /**
     * Set services
     * @param {Array} services - Services array
     */
    setServices(services) {
        this.setState({ services });
    }

    /**
     * Set reviews
     * @param {Array} reviews - Reviews array
     */
    setReviews(reviews) {
        this.setState({ reviews });
    }

    /**
     * Set current service
     * @param {object} service - Service object
     */
    setCurrentService(service) {
        this.setState({ currentService: service });
    }

    /**
     * Set user
     * @param {object} user - User object
     */
    setUser(user) {
        this.setState({ user });
    }
}

export const store = new Store();
