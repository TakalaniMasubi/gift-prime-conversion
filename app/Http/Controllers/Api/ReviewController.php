<?php

namespace App\Http\Controllers\Api;

/**
 * API Review Controller
 * Handles API requests for reviews
 */
class ReviewController
{
    public function index()
    {
        $reviews = json_decode(file_get_contents(__DIR__ . '/../../../storage/data/reviews.json'), true);
        
        header('Content-Type: application/json');
        echo json_encode([
            'success' => true,
            'data' => $reviews
        ]);
        exit;
    }
    
    public function store()
    {
        $data = json_decode(file_get_contents('php://input'), true);
        
        $reviews = json_decode(file_get_contents(__DIR__ . '/../../../storage/data/reviews.json'), true);
        
        $newReview = [
            'id' => uniqid(),
            'name' => $data['name'] ?? '',
            'rating' => $data['rating'] ?? 5,
            'review' => $data['review'] ?? '',
            'created_at' => date('Y-m-d H:i:s'),
            'approved' => false
        ];
        
        $reviews[] = $newReview;
        
        file_put_contents(__DIR__ . '/../../../storage/data/reviews.json', json_encode($reviews, JSON_PRETTY_PRINT));
        
        header('Content-Type: application/json');
        echo json_encode([
            'success' => true,
            'message' => 'Review submitted successfully',
            'data' => $newReview
        ]);
        exit;
    }
}
