/**
 * Gift Prime Conversion - SPA Router
 * Client-side routing engine
 */

export class Router {
    constructor() {
        this.routes = new Map();
        this.currentRoute = null;
    }

    /**
     * Register a route handler
     * @param {string} path - Route path
     * @param {Function} handler - Route handler function
     */
    register(path, handler) {
        this.routes.set(path, handler);
    }

    /**
     * Initialize the router
     */
    init() {
        window.addEventListener('popstate', () => {
            this.handleRoute();
        });

        this.handleRoute();
    }

    /**
     * Handle the current route
     */
    async handleRoute() {
        const path = window.location.pathname;
        const handler = this.findRoute(path);

        if (handler) {
            try {
                const module = await handler();
                if (module.default) {
                    module.default();
                }
                this.currentRoute = path;
            } catch (error) {
                console.error('Route handler error:', error);
            }
        } else {
            console.error('Route not found:', path);
        }
    }

    /**
     * Find a matching route
     * @param {string} path - Current path
     * @returns {Function|null} Route handler
     */
    findRoute(path) {
        // Exact match
        if (this.routes.has(path)) {
            return this.routes.get(path);
        }

        // Parameterized routes
        for (const [routePath, handler] of this.routes) {
            const regex = this.pathToRegex(routePath);
            const match = path.match(regex);
            if (match) {
                return handler;
            }
        }

        return null;
    }

    /**
     * Convert route path to regex
     * @param {string} path - Route path
     * @returns {RegExp} Regular expression
     */
    pathToRegex(path) {
        const regexString = path.replace(/:([^/]+)/g, '([^/]+)');
        return new RegExp(`^${regexString}$`);
    }

    /**
     * Navigate to a route
     * @param {string} path - Target path
     */
    navigate(path) {
        window.history.pushState({}, '', path);
        this.handleRoute();
    }
}
