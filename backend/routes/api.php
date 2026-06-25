<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProvinceController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\AuthController;

/*
|--------------------------------------------------------------------------
| Route សាធារណៈ (មិនចាំបាច់ login)
|--------------------------------------------------------------------------
*/

Route::post('register', [AuthController::class, 'register']);
Route::post('login', [AuthController::class, 'login']);

/*
|--------------------------------------------------------------------------
| Route ការពារ (ត្រូវ login)
|--------------------------------------------------------------------------
*/

Route::middleware(['auth:api'])->group(function () {

    // user បច្ចុប្បន្ន
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    // roles (ត្រូវ login)
    Route::apiResource('roles', RoleController::class);

    // provinces (ត្រូវ login)
    Route::apiResource('provinces', ProvinceController::class);

    // products (ត្រូវ login)
    Route::apiResource('products', ProductController::class);
});