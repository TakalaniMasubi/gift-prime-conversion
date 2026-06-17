<?php

namespace App\Http\Controllers\Api;

/**
 * API Contact Controller
 * Handles API requests for contact form
 */
class ContactController
{
    public function store()
    {
        $data = json_decode(file_get_contents('php://input'), true);
        
        $contacts = json_decode(file_get_contents(__DIR__ . '/../../../storage/data/contacts.json'), true);
        
        $newContact = [
            'id' => uniqid(),
            'name' => $data['name'] ?? '',
            'email' => $data['email'] ?? '',
            'phone' => $data['phone'] ?? '',
            'message' => $data['message'] ?? '',
            'created_at' => date('Y-m-d H:i:s'),
            'status' => 'pending'
        ];
        
        $contacts[] = $newContact;
        
        file_put_contents(__DIR__ . '/../../../storage/data/contacts.json', json_encode($contacts, JSON_PRETTY_PRINT));
        
        header('Content-Type: application/json');
        echo json_encode([
            'success' => true,
            'message' => 'Message sent successfully',
            'data' => $newContact
        ]);
        exit;
    }
}
