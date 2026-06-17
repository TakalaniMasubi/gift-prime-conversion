<?php

namespace App\Http\Controllers\Api;

/**
 * API Job Application Controller
 * Handles API requests for job applications
 */
class JobApplicationController
{
    public function store()
    {
        $data = json_decode(file_get_contents('php://input'), true);
        
        $applications = json_decode(file_get_contents(__DIR__ . '/../../../storage/data/job_applications.json'), true);
        
        $newApplication = [
            'id' => uniqid(),
            'name' => $data['name'] ?? '',
            'surname' => $data['surname'] ?? '',
            'address' => $data['address'] ?? '',
            'phone' => $data['phone'] ?? '',
            'email' => $data['email'] ?? '',
            'service_interest' => $data['service_interest'] ?? '',
            'cv_data' => $data['cv_data'] ?? '',
            'created_at' => date('Y-m-d H:i:s'),
            'status' => 'pending'
        ];
        
        $applications[] = $newApplication;
        
        file_put_contents(__DIR__ . '/../../../storage/data/job_applications.json', json_encode($applications, JSON_PRETTY_PRINT));
        
        header('Content-Type: application/json');
        echo json_encode([
            'success' => true,
            'message' => 'Job application submitted successfully',
            'data' => $newApplication
        ]);
        exit;
    }
    
    public function show($id)
    {
        $applications = json_decode(file_get_contents(__DIR__ . '/../../../storage/data/job_applications.json'), true);
        
        $application = null;
        foreach ($applications as $a) {
            if ($a['id'] === $id) {
                $application = $a;
                break;
            }
        }
        
        header('Content-Type: application/json');
        if ($application) {
            echo json_encode([
                'success' => true,
                'data' => $application
            ]);
        } else {
            echo json_encode([
                'success' => false,
                'message' => 'Application not found'
            ]);
        }
        exit;
    }
}
