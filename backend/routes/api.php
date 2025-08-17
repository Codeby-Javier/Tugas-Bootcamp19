<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProductController;

// Route untuk CRUD produk
Route::resource('products', ProductController::class);
