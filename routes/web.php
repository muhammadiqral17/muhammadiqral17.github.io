<?php
use illuminate\Support\Facades\Route;
use App\Http\Controllers\BalitaController;
use App\Http\Controllers\BalitaController as ControllersBalitaController;
use inertia\Inertia;
use Illuminate\Support\Facades\Route as RouteFacade;

Route::resource('balitas', BalitaController::class);


