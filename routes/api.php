<?php

/**
 * API Routes
 * 
 * Defines all API endpoints that return JSON
 */

// Services API
Route::get('/api/services', 'Api\\ServiceController@index');
Route::get('/api/services/{id}', 'Api\\ServiceController@show');

// Quotes API
Route::post('/api/quotes', 'Api\\QuoteController@store');
Route::get('/api/quotes/{id}', 'Api\\QuoteController@show');

// Service Requests API
Route::post('/api/service-requests', 'Api\\ServiceRequestController@store');
Route::get('/api/service-requests/{id}', 'Api\\ServiceRequestController@show');

// Job Applications API
Route::post('/api/job-applications', 'Api\\JobApplicationController@store');
Route::get('/api/job-applications/{id}', 'Api\\JobApplicationController@show');

// Reviews API
Route::get('/api/reviews', 'Api\\ReviewController@index');
Route::post('/api/reviews', 'Api\\ReviewController@store');

// Contact API
Route::post('/api/contact', 'Api\\ContactController@store');
