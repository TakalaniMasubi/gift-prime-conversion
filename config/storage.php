<?php

/**
 * Storage Configuration
 */

return [
    'default' => 'json',
    'json' => [
        'path' => __DIR__ . '/../storage/data',
        'files' => [
            'services' => 'services.json',
            'quotes' => 'quotes.json',
            'service_requests' => 'service_requests.json',
            'job_applications' => 'job_applications.json',
            'reviews' => 'reviews.json',
            'contacts' => 'contacts.json',
        ]
    ],
    'logs' => [
        'path' => __DIR__ . '/../storage/logs',
        'file' => 'app.log'
    ]
];
