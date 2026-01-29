<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\QuotationController;
use App\Http\Controllers\OrderController;



// Public Authentication Routes
Route::post('/auth/signup', [AuthController::class, 'signup']);
Route::post('/auth/login', [AuthController::class, 'login']);

// Protected Routes (Sanctum)
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
    
    // Users
    Route::get('/vendors', [AuthController::class, 'getVendors']);

    // Orders (Protected)
    Route::get('/orders', [OrderController::class, 'index']); // Filtered by user/role
    Route::post('/orders', [OrderController::class, 'store']); // Create order linked to user
    Route::put('/orders/{id}', [OrderController::class, 'update']); // Update status


    // Products (Protected based on role logic in controller)
    Route::get('/admin/products', [ProductController::class, 'index']); // Admin: Fetch all
    Route::post('/products', [ProductController::class, 'store']); // Vendor only
    Route::put('/products/{id}', [ProductController::class, 'update']); // Using PUT (with _method: PUT from frontend)
    Route::put('/products/{id}', [ProductController::class, 'update']); // Using PUT (with _method: PUT from frontend)
    Route::delete('/products/{id}', [ProductController::class, 'destroy']); // Vendor only
    Route::put('/products/{id}/approve', [ProductController::class, 'approve']); // Admin only
    
    // User Management
    Route::put('/users/{id}/toggle-status', [AuthController::class, 'toggleStatus']); // Admin only
    
    // Quotations (Protected)
    Route::post('/quotes', [QuotationController::class, 'store']);
    Route::get('/quotes', [QuotationController::class, 'index']); // Filtered
    Route::put('/quotes/{id}', [QuotationController::class, 'update']);
    Route::delete('/quotes/{id}', [QuotationController::class, 'destroy']);
    Route::get('/quotes/search/{key}', [QuotationController::class, 'search']);
});

// Public Read-Only Routes (If needed)
Route::get('/products', [ProductController::class, 'index']);
Route::get('/products/{id}', [ProductController::class, 'show']);
Route::get('/products/search/{key}', [ProductController::class, 'search']);

// Contacts (Keep public or protect as needed, assuming public for now)
Route::post('/contacts', [ContactController::class, 'store']);
Route::get('/contacts', [ContactController::class, 'index']); // Should probably be admin only
Route::delete('/contacts/{id}', [ContactController::class, 'destroy']);
