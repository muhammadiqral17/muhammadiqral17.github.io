<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\BalitaController;
use App\Http\Controllers\StatusGiziController;
use App\Http\Controllers\RiwayatKesehatanController;
use App\Http\Controllers\AuthController;
use Inertia\Inertia;

// Route Homepage
Route::get('/homepage', function () {
    return Inertia::render('Homepage/Homepage');
})->name('homepage');

// Route Dashboard (Updated - with auth middleware)
Route::get('/dashboard', [DashboardController::class, 'index'])
    ->middleware('auth')
    ->name('dashboard');

// Route Balita
Route::resource('balitas', BalitaController::class);

// Route Status Gizi
Route::resource('status_gizis', StatusGiziController::class);

// Route Riwayat Kesehatan (DITAMBAHKAN)
Route::resource('riwayat_kesehatans', RiwayatKesehatanController::class);

// Route Auth
Route::get('login', [AuthController::class, 'showLogin'])->name('login');
Route::post('login', [AuthController::class, 'login'])->name('login.post');
Route::get('register', [AuthController::class, 'showRegister'])->name('register');
Route::post('register', [AuthController::class, 'register'])->name('register.post');
Route::post('logout', [AuthController::class, 'logout'])->name('logout');
