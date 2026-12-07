<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Inertia\Inertia;

class DoctorController extends Controller
{
    // 1. Tampilkan Daftar Dokter
    public function index()
    {
        $doctors = User::where('role', 'doctor')->latest()->get();

        return Inertia::render('Admin/Doctors/Index', [
            'doctors' => $doctors
        ]);
    }

    // 2. Form Tambah Dokter
    public function create()
    {
        return Inertia::render('Admin/Doctors/Create');
    }

    // 3. Simpan Dokter Baru
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
        ]);

        User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => 'doctor',
        ]);

        return redirect()->route('admin.doctors.index')->with('success', 'Akun Dokter berhasil ditambahkan!');
    }

    // 4. Form Edit Dokter
    public function edit($id)
    {
        $doctor = User::findOrFail($id);

        return Inertia::render('Admin/Doctors/Edit', [
            'doctor' => $doctor
        ]);
    }

    // 5. Proses Update Data Dokter
    public function update(Request $request, $id)
    {
        $doctor = User::findOrFail($id);

        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,' . $id,
            'password' => ['nullable', 'confirmed', Rules\Password::defaults()],
        ]);

        $doctor->name = $request->name;
        $doctor->email = $request->email;

        if ($request->filled('password')) {
            $doctor->password = Hash::make($request->password);
        }

        $doctor->save();

        return redirect()->route('admin.doctors.index')->with('success', 'Data Dokter berhasil diperbarui!');
    }

    // 6. Hapus Dokter
    public function destroy($id)
    {
        $doctor = User::findOrFail($id);

        if ($doctor->id === Auth::id()) {
            return back()->with('error', 'Anda tidak bisa menghapus akun Anda sendiri.');
        }

        $doctor->delete();

        return back()->with('success', 'Akun Dokter beserta datanya berhasil dihapus.');
    }
}
