<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\DoctorController;
use App\Http\Controllers\PatientController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ScreeningController;
use App\Http\Middleware\CheckRole;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Home', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::middleware(['auth', 'verified'])->group(function () {

    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // ==========================================
    // ROUTE ADMIN (Manajemen Dokter)
    // ==========================================
    Route::prefix('admin')
        ->name('admin.')
        ->middleware([CheckRole::class.':admin'])
        ->group(function () {
            Route::get('/doctors', [DoctorController::class, 'index'])->name('doctors.index');
            Route::get('/doctors/create', [DoctorController::class, 'create'])->name('doctors.create');
            Route::post('/doctors', [DoctorController::class, 'store'])->name('doctors.store');
            Route::get('/doctors/{id}/edit', [DoctorController::class, 'edit'])->name('doctors.edit');
            Route::patch('/doctors/{id}', [DoctorController::class, 'update'])->name('doctors.update');
            Route::delete('/doctors/{id}', [DoctorController::class, 'destroy'])->name('doctors.destroy');
        });

    // ==========================================
    // ROUTE PASIEN (Manajemen Data Pasien)
    // ==========================================
    Route::middleware([CheckRole::class.':admin,doctor'])->group(function () {
        Route::get('/patients', [PatientController::class, 'index'])->name('patients.index');
        Route::get('/patients/create', [PatientController::class, 'create'])->name('patients.create');
        Route::post('/patients', [PatientController::class, 'store'])->name('patients.store');
        Route::delete('/patients/{id}', [PatientController::class, 'destroy'])->name('patients.destroy');
    });

    // ==========================================
    // ROUTE SKRINING
    // ==========================================

    // Ini dibatasi khusus untuk Admin & Dokter
    Route::middleware([CheckRole::class.':admin,doctor'])->group(function () {
        Route::get('/screenings/create', [ScreeningController::class, 'create'])->name('screenings.create');
        Route::post('/screenings', [ScreeningController::class, 'store'])->name('screenings.store');
        Route::put('/screenings/{id}/validate', [ScreeningController::class, 'validateResult'])->name('screenings.validate');
    });

    // Rute bebas yang bisa diakses Semua Role
    Route::get('/screenings', [ScreeningController::class, 'index'])->name('screenings.index');
    Route::get('/screenings/{id}', [ScreeningController::class, 'show'])->name('screenings.show');
    Route::get('/screenings/{id}/print', [ScreeningController::class, 'print'])->name('screenings.print');

    Route::post('/screenings/analyze', [ScreeningController::class, 'analyze'])->name('screenings.analyze');
});

// ==========================================
// ROUTE PROFIL (Semua Role)
// ==========================================
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'show'])->name('profile.show');
    Route::get('/profile/settings', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
