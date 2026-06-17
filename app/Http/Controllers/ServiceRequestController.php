<?php

namespace App\Http\Controllers;

/**
 * Service Request Controller
 * Handles detailed service request form
 */
class ServiceRequestController
{
    public function index()
    {
        $services = json_decode(file_get_contents(__DIR__ . '/../../storage/data/services.json'), true);
        
        return [
            'page' => 'service-request',
            'services' => $services,
        ];
    }
    
    public function store()
    {
        $data = $_POST;
        
        $requests = json_decode(file_get_contents(__DIR__ . '/../../storage/data/service_requests.json'), true);
        
        $newRequest = [
            'id' => uniqid(),
            'name' => $data['name'] ?? '',
            'surname' => $data['surname'] ?? '',
            'address' => $data['address'] ?? '',
            'phone' => $data['phone'] ?? '',
            'email' => $data['email'] ?? '',
            'service' => $data['service'] ?? '',
            'frequency' => $data['frequency'] ?? '',
            'specifics' => $data['specifics'] ?? '',
            'created_at' => date('Y-m-d H:i:s'),
            'status' => 'pending'
        ];
        
        $requests[] = $newRequest;
        
        file_put_contents(__DIR__ . '/../../storage/data/service_requests.json', json_encode($requests, JSON_PRETTY_PRINT));
        
        return ['success' => true, 'message' => 'Service request submitted successfully'];
    }
}
