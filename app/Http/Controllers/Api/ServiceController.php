<?php

namespace App\Http\Controllers\Api;

/**
 * API Service Controller
 * Handles API requests for services
 */
class ServiceController
{
    public function index()
    {
        $services = json_decode(file_get_contents(__DIR__ . '/../../../storage/data/services.json'), true);
        
        header('Content-Type: application/json');
        echo json_encode([
            'success' => true,
            'data' => $services
        ]);
        exit;
    }
    
    public function show($id)
    {
        $services = json_decode(file_get_contents(__DIR__ . '/../../../storage/data/services.json'), true);
        
        $service = null;
        foreach ($services as $s) {
            if ($s['id'] === $id) {
                $service = $s;
                break;
            }
        }
        
        header('Content-Type: application/json');
        if ($service) {
            echo json_encode([
                'success' => true,
                'data' => $service
            ]);
        } else {
            echo json_encode([
                'success' => false,
                'message' => 'Service not found'
            ]);
        }
        exit;
    }
}
