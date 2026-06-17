<?php

namespace App\Http\Controllers;

/**
 * Quote Controller
 * Handles quote request form
 */
class QuoteController
{
    public function index()
    {
        $services = json_decode(file_get_contents(__DIR__ . '/../../storage/data/services.json'), true);
        
        return [
            'page' => 'quote',
            'services' => $services,
        ];
    }
    
    public function store()
    {
        $data = $_POST;
        
        $quotes = json_decode(file_get_contents(__DIR__ . '/../../storage/data/quotes.json'), true);
        
        $newQuote = [
            'id' => uniqid(),
            'name' => $data['name'] ?? '',
            'email' => $data['email'] ?? '',
            'phone' => $data['phone'] ?? '',
            'service' => $data['service'] ?? '',
            'message' => $data['message'] ?? '',
            'created_at' => date('Y-m-d H:i:s'),
            'status' => 'pending'
        ];
        
        $quotes[] = $newQuote;
        
        file_put_contents(__DIR__ . '/../../storage/data/quotes.json', json_encode($quotes, JSON_PRETTY_PRINT));
        
        return ['success' => true, 'message' => 'Quote request submitted successfully'];
    }
}
