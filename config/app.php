<?php

/**
 * Application Configuration
 */

return [
    'name' => 'Gift Prime Conversion',
    'tagline' => 'Clean environment gives peace of mind',
    'subtitle' => 'Cleaning Service',
    'env' => getenv('APP_ENV') ?: 'development',
    'debug' => getenv('APP_DEBUG') !== 'false',
    'url' => getenv('APP_URL') ?: 'http://localhost:8000',
    'timezone' => 'Africa/Johannesburg',
    'locale' => 'en',
];
