<?php

namespace App\Http\Controllers;

/**
 * Home Controller
 * Handles the main landing page
 */
class HomeController
{
    public function index()
    {
        // Load services data
        $services = json_decode(file_get_contents(__DIR__ . '/../../storage/data/services.json'), true);
        
        // Load reviews
        $reviews = json_decode(file_get_contents(__DIR__ . '/../../storage/data/reviews.json'), true);
        
        // Return view data
        return [
            'page' => 'home',
            'services' => $services,
            'reviews' => $reviews,
        ];
    }
}
