<?php

namespace App\Http\Controllers\Api;

/**
 * API Quote Controller
 * Handles API requests for quotes
 */
class QuoteController
{
    public function store()
    {
        $data = json_decode(file_get_contents('php://input'), true);
        
        $quotes = json_decode(file_get_contents(__DIR__ . '/../../../storage/data/quotes.json'), true);
        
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
        
        file_put_contents(__DIR__ . '/../../../storage/data/quotes.json', json_encode($quotes, JSON_PRETTY_PRINT));
        
        header('Content-Type: application/json');
        echo json_encode([
            'success' => true,
            'message' => 'Quote request submitted successfully',
            'data' => $newQuote
        ]);
        exit;
    }
    
    public function show($id)
    {
        $quotes = json_decode(file_get_contents(__DIR__ . '/../../../storage/data/quotes.json'), true);
        
        $quote = null;
        foreach ($quotes as $q) {
            if ($q['id'] === $id) {
                $quote = $q;
                break;
            }
        }
        
        header('Content-Type: application/json');
        if ($quote) {
            echo json_encode([
                'success' => true,
                'data' => $quote
            ]);
        } else {
            echo json_encode([
                'success' => false,
                'message' => 'Quote not found'
            ]);
        }
        exit;
    }
}
