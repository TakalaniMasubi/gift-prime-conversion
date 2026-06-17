<?php

namespace App\Http\Controllers;

/**
 * Contact Controller
 * Handles contact form
 */
class ContactController
{
    public function index()
    {
        return [
            'page' => 'contact',
        ];
    }
    
    public function store()
    {
        $data = $_POST;
        
        $contacts = json_decode(file_get_contents(__DIR__ . '/../../storage/data/contacts.json'), true);
        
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
        
        file_put_contents(__DIR__ . '/../../storage/data/contacts.json', json_encode($contacts, JSON_PRETTY_PRINT));
        
        return ['success' => true, 'message' => 'Message sent successfully'];
    }
}
