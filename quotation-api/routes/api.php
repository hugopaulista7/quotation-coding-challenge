<?php

use App\Http\Controllers\Api\QuotationsController;
use App\Http\Controllers\Api\UsersController;
use Illuminate\Support\Facades\Route;

Route::post('/register', [UsersController::class, 'register']);
Route::post('/login', [UsersController::class, 'login']);


Route::middleware('auth:sanctum')->group(function () {
    Route::post('/quotation', [QuotationsController::class, 'createQuotation']);
});
