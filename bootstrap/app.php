<?php

/**
 * Bootstrap Application
 * 
 * Initializes the application, loads configuration,
 * sets up autoloading, and starts the router.
 */

// Load Composer autoloader
require_once __DIR__ . '/../vendor/autoload.php';

// Load configuration
require_once __DIR__ . '/../config/app.php';

// Start session
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Load routes
require_once __DIR__ . '/../routes/web.php';
require_once __DIR__ . '/../routes/api.php';

// Simple router implementation
class Application {
    public function run() {
        $uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
        $method = $_SERVER['REQUEST_METHOD'];
        
        // Route the request
        $this->route($uri, $method);
    }
    
    private function route($uri, $method) {
        // Remove query string
        $uri = strtok($uri, '?');
        
        // API routes
        if (strpos($uri, '/api') === 0) {
            header('Content-Type: application/json');
            echo json_encode(['message' => 'API endpoint - ' . $uri]);
            return;
        }
        
        // Web routes - serve the main application
        require_once __DIR__ . '/../public/index.php';
    }
}

return new Application();
