<?php

namespace App\Http\Controllers;

/**
 * About Controller
 * Handles the About Us page
 */
class AboutController
{
    public function index()
    {
        return [
            'page' => 'about',
            'title' => 'About Us',
        ];
    }
}
