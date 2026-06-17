<?php

/**
 * Web Routes
 * 
 * Defines all UI routes that return HTML/SPA shell
 */

// Home page
Route::get('/', 'HomeController@index');

// About us
Route::get('/about', 'AboutController@index');

// Services
Route::get('/services', 'ServiceController@index');
Route::get('/services/{slug}', 'ServiceController@show');

// Request for quote
Route::get('/quote', 'QuoteController@index');
Route::post('/quote', 'QuoteController@store');

// Request for service
Route::get('/service-request', 'ServiceRequestController@index');
Route::post('/service-request', 'ServiceRequestController@store');

// Apply for job
Route::get('/careers', 'CareerController@index');
Route::post('/careers', 'CareerController@store');

// Reviews
Route::get('/reviews', 'ReviewController@index');
Route::post('/reviews', 'ReviewController@store');

// Contact
Route::get('/contact', 'ContactController@index');
Route::post('/contact', 'ContactController@store');
