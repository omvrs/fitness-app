<?php

use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\BlogPostController;
use App\Http\Controllers\Api\ExerciseController;
use App\Http\Controllers\Api\MessageController;
use App\Http\Controllers\Api\NutritionPlanController;
use App\Http\Controllers\Api\ProgramController;
use App\Http\Controllers\Api\ProgressController;
use App\Http\Controllers\Api\SubscriptionController;
use Illuminate\Support\Facades\Route;

Route::prefix('auth')->group(function () {
    Route::post('register', [AuthController::class, 'register']);
    Route::post('login', [AuthController::class, 'login']);
    Route::post('forgot-password', [AuthController::class, 'forgotPassword']);
    Route::post('reset-password', [AuthController::class, 'resetPassword']);
    Route::middleware('auth:sanctum')->group(function () {
        Route::get('user', [AuthController::class, 'user']);
        Route::put('profile', [AuthController::class, 'updateProfile']);
        Route::post('logout', [AuthController::class, 'logout']);
        Route::post('email/verification-notification', [AuthController::class, 'sendVerification']);
    });
});

Route::apiResource('programs', ProgramController::class)->only(['index', 'show']);
Route::apiResource('exercises', ExerciseController::class)->only(['index', 'show']);
Route::apiResource('nutrition-plans', NutritionPlanController::class)->only(['index', 'show']);
Route::apiResource('blog', BlogPostController::class)->only(['index', 'show']);

Route::middleware('auth:sanctum')->group(function () {
    Route::apiResource('progress', ProgressController::class)->except(['create', 'edit']);
    Route::post('subscriptions/checkout', [SubscriptionController::class, 'checkout']);
    Route::get('subscriptions/current', [SubscriptionController::class, 'current']);
    Route::apiResource('messages', MessageController::class)->only(['index', 'store']);

    Route::middleware('role:coach,admin')->group(function () {
        Route::apiResource('coach/programs', ProgramController::class)->except(['create', 'edit']);
        Route::apiResource('coach/nutrition-plans', NutritionPlanController::class)->except(['create', 'edit']);
    });

    Route::prefix('admin')->middleware('role:admin')->group(function () {
        Route::get('stats', [AdminController::class, 'stats']);
        Route::get('reports/users-growth', [AdminController::class, 'usersGrowth']);
        Route::get('reports/revenue', [AdminController::class, 'revenue']);
        Route::get('reports/popular-programs', [AdminController::class, 'popularPrograms']);
        Route::get('reports/export/{type}', [AdminController::class, 'export']);
        Route::apiResource('programs', ProgramController::class)->except(['create', 'edit']);
        Route::apiResource('exercises', ExerciseController::class)->except(['create', 'edit']);
        Route::apiResource('nutrition-plans', NutritionPlanController::class)->except(['create', 'edit']);
        Route::apiResource('blog', BlogPostController::class)->except(['create', 'edit']);
    });
});

