<?php

namespace App\Http\Controllers;

/**
 * Service Controller
 * Handles services listing and detail pages
 */
class ServiceController
{
    public function index()
    {
        $services = json_decode(file_get_contents(__DIR__ . '/../../storage/data/services.json'), true);
        
        return [
            'page' => 'services',
            'services' => $services,
        ];
    }
    
    public function show($slug)
    {
        $services = json_decode(file_get_contents(__DIR__ . '/../../storage/data/services.json'), true);
        
        $service = null;
        foreach ($services as $s) {
            if ($s['slug'] === $slug) {
                $service = $s;
                break;
            }
        }
        
        if (!$service) {
            return ['error' => 'Service not found'];
        }
        
        return [
            'page' => 'service-detail',
            'service' => $service,
        ];
    }
}
