<?php

namespace App\Http\Controllers\Api;

/**
 * API Service Request Controller
 * Handles API requests for service requests
 */
class ServiceRequestController
{
    public function store()
    {
        $data = json_decode(file_get_contents('php://input'), true);
        
        $requests = json_decode(file_get_contents(__DIR__ . '/../../../storage/data/service_requests.json'), true);
        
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
        
        file_put_contents(__DIR__ . '/../../../storage/data/service_requests.json', json_encode($requests, JSON_PRETTY_PRINT));
        
        header('Content-Type: application/json');
        echo json_encode([
            'success' => true,
            'message' => 'Service request submitted successfully',
            'data' => $newRequest
        ]);
        exit;
    }
    
    public function show($id)
    {
        $requests = json_decode(file_get_contents(__DIR__ . '/../../../storage/data/service_requests.json'), true);
        
        $request = null;
        foreach ($requests as $r) {
            if ($r['id'] === $id) {
                $request = $r;
                break;
            }
        }
        
        header('Content-Type: application/json');
        if ($request) {
            echo json_encode([
                'success' => true,
                'data' => $request
            ]);
        } else {
            echo json_encode([
                'success' => false,
                'message' => 'Service request not found'
            ]);
        }
        exit;
    }
}
