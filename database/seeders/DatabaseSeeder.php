<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Patient;
use Illuminate\Support\Facades\Hash;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Buat Akun Admin
        User::create([
            'name' => 'Administrator Sistem',
            'email' => 'admin@gmail.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
        ]);

        // 2. Buat Akun Dokter (Asmadi Hidayat)
        $doctor = User::create([
            'name' => 'Dr. Asmadi Hidayat',
            'email' => 'dokter@gmail.com',
            'password' => Hash::make('password'),
            'role' => 'doctor',
        ]);

        // 3. Buat Akun Pasien (Opsional, jika pasien juga bisa login)
        $patientUser = User::create([
            'name' => 'Budi Santoso',
            'email' => 'pasien@gmail.com',
            'password' => Hash::make('password'),
            'role' => 'patient',
        ]);

        // 4. Buat Data Demografi Pasien (Terhubung ke Dokter Asmadi)
        Patient::create([
            'nik' => '3201234567890001',
            'name' => 'Budi Santoso',
            'gender' => 'L',
            'date_of_birth' => '1985-06-15',
            'address' => 'Jl. Merdeka No. 10, Jakarta',
            'doctor_id' => $doctor->id,
        ]);
    }
}
