<?php

namespace App\Http\Controllers;

/**
 * Career Controller
 * Handles job application form
 */
class CareerController
{
    public function index()
    {
        $services = json_decode(file_get_contents(__DIR__ . '/../../storage/data/services.json'), true);
        
        return [
            'page' => 'careers',
            'services' => $services,
        ];
    }
    
    public function store()
    {
        $data = $_POST;
        
        // Handle CV upload
        $cvPath = '';
        if (isset($_FILES['cv']) && $_FILES['cv']['error'] === UPLOAD_ERR_OK) {
            $uploadDir = __DIR__ . '/../../storage/uploads/';
            if (!is_dir($uploadDir)) {
                mkdir($uploadDir, 0777, true);
            }
            $cvPath = 'storage/uploads/' . basename($_FILES['cv']['name']);
            move_uploaded_file($_FILES['cv']['tmp_name'], __DIR__ . '/../../' . $cvPath);
        }
        
        $applications = json_decode(file_get_contents(__DIR__ . '/../../storage/data/job_applications.json'), true);
        
        $newApplication = [
            'id' => uniqid(),
            'name' => $data['name'] ?? '',
            'surname' => $data['surname'] ?? '',
            'address' => $data['address'] ?? '',
            'phone' => $data['phone'] ?? '',
            'email' => $data['email'] ?? '',
            'service_interest' => $data['service_interest'] ?? '',
            'cv_path' => $cvPath,
            'created_at' => date('Y-m-d H:i:s'),
            'status' => 'pending'
        ];
        
        $applications[] = $newApplication;
        
        file_put_contents(__DIR__ . '/../../storage/data/job_applications.json', json_encode($applications, JSON_PRETTY_PRINT));
        
        return ['success' => true, 'message' => 'Job application submitted successfully'];
    }
}
