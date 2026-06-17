<?php

/**
 * Public Entry Point
 * 
 * This file serves as the public entry point for the application.
 * It includes the main application bootstrap and handles routing.
 */

// Bootstrap the application
require_once __DIR__ . '/../bootstrap/app.php';

// Get the app instance
$app = require __DIR__ . '/../bootstrap/app.php';

// Run the application
$app->run();
