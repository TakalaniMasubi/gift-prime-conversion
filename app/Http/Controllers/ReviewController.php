<?php

namespace App\Http\Controllers;

/**
 * Review Controller
 * Handles customer reviews
 */
class ReviewController
{
    public function index()
    {
        $reviews = json_decode(file_get_contents(__DIR__ . '/../../storage/data/reviews.json'), true);
        
        return [
            'page' => 'reviews',
            'reviews' => $reviews,
        ];
    }
    
    public function store()
    {
        $data = $_POST;
        
        $reviews = json_decode(file_get_contents(__DIR__ . '/../../storage/data/reviews.json'), true);
        
        $newReview = [
            'id' => uniqid(),
            'name' => $data['name'] ?? '',
            'rating' => $data['rating'] ?? 5,
            'review' => $data['review'] ?? '',
            'created_at' => date('Y-m-d H:i:s'),
            'approved' => false
        ];
        
        $reviews[] = $newReview;
        
        file_put_contents(__DIR__ . '/../../storage/data/reviews.json', json_encode($reviews, JSON_PRETTY_PRINT));
        
        return ['success' => true, 'message' => 'Review submitted successfully'];
    }
}
