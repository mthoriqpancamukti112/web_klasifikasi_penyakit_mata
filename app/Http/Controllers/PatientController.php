<?php

namespace App\Http\Controllers;

use App\Models\Patient;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Carbon\Carbon;

class PatientController extends Controller
{
    public function index()
    {
        $query = Patient::orderBy('created_at', 'desc');

        if (Auth::user()->role !== 'admin') {
            $query->where('doctor_id', Auth::id());
        }

        $patients = $query->get()->map(function ($patient) {
            return [
                'id' => $patient->id,
                'nik' => $patient->nik,
                'name' => $patient->name,
                'gender' => $patient->gender === 'L' ? 'Laki-laki' : 'Perempuan',
                'age' => Carbon::parse($patient->date_of_birth)->age,
                'address' => $patient->address,
                'created_at' => $patient->created_at->format('d M Y'),
            ];
        });

        return Inertia::render('Patients/Index', [
            'patients' => $patients
        ]);
    }

    public function create()
    {
        if (Auth::user()->role === 'admin') {
            return redirect()->route('dashboard')->with('error', 'Akses Ditolak: Hanya Dokter yang dapat mendaftarkan pasien.');
        }

        return Inertia::render('Patients/Create');
    }

    public function store(Request $request)
    {
        if (Auth::user()->role === 'admin') {
            return redirect()->route('dashboard')->with('error', 'Akses Ditolak: Administrator tidak diizinkan mendaftarkan pasien.');
        }

        // 1. Validasi Input sesuai aturan lama Anda
        $request->validate([
            'nik' => 'required|string|size:16|unique:patients,nik',
            'name' => 'required|string|max:255',
            'gender' => 'required|in:L,P',
            'date_of_birth' => 'required|date|before:today',
            'address' => 'required|string|max:500',
        ], [
            'nik.unique' => 'NIK ini sudah terdaftar di sistem.',
            'nik.size' => 'NIK harus tepat 16 digit.',
        ]);

        // 2. Gunakan DB Transaction agar aman (Jika gagal satu, dibatalkan semua)
        DB::beginTransaction();

        try {
            // A. Buat Akun Login (User) untuk Pasien
            $userPatient = User::create([
                'name' => $request->name,
                'email' => $request->nik . '@gmail.com', // Email dummy berbasis NIK
                'password' => Hash::make($request->nik), // Password default adalah NIK
                'role' => 'patient',
            ]);

            // B. Buat Data Demografi Pasien
            Patient::create([
                'user_id' => $userPatient->id, // Hubungkan dengan ID akun login yang baru
                'nik' => $request->nik,
                'name' => $request->name,
                'gender' => $request->gender,
                'date_of_birth' => $request->date_of_birth,
                'address' => $request->address,
                'doctor_id' => Auth::id(), // Dokter yang sedang login
            ]);

            DB::commit(); // Simpan permanen

            return redirect()->route('patients.index')->with('success', 'Data pasien berhasil ditambahkan! Akun login telah dibuat (Email/Password: NIK).');
        } catch (\Exception $e) {
            DB::rollBack(); // Batalkan jika terjadi error database
            return back()->with('error', 'Gagal mendaftarkan pasien: ' . $e->getMessage());
        }
    }

    public function destroy($id)
    {
        $patient = Patient::findOrFail($id);

        if (Auth::user()->role === 'admin' || $patient->doctor_id === Auth::id()) {
            $userId = $patient->user_id; // Ambil ID akun login pasien (jika ada)

            // Hapus profil pasien
            $patient->delete();

            // Hapus juga akun login (User) pasien agar tidak jadi sampah data
            if ($userId) {
                User::where('id', $userId)->delete();
            }

            return back()->with('success', 'Data pasien beserta akun login-nya berhasil dihapus.');
        }

        return back()->with('error', 'Akses Ditolak: Anda tidak memiliki wewenang untuk menghapus data ini.');
    }
}
