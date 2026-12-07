<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Inertia\Inertia;

class AdminController extends Controller
{
    // 1. Tampilkan Daftar Dokter (Read)
    public function index()
    {
        $users = User::where('role', 'doctor')->latest()->get();

        return Inertia::render('Admin/Users/Index', [
            'users' => $users
        ]);
    }

    // 2. Form Tambah Dokter (Create)
    public function create()
    {
        return Inertia::render('Admin/Users/Create');
    }

    // 3. Simpan Dokter Baru (Store)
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

        return redirect()->route('admin.users.index')->with('success', 'Akun Dokter berhasil ditambahkan!');
    }

    // 4. [BARU] Form Edit Dokter (Edit)
    public function edit($id)
    {
        $user = User::findOrFail($id);

        return Inertia::render('Admin/Users/Edit', [
            'doctor' => $user
        ]);
    }

    // 5. [BARU] Proses Update Data Dokter (Update)
    public function update(Request $request, $id)
    {
        $user = User::findOrFail($id);

        $request->validate([
            'name' => 'required|string|max:255',
            // Validasi email: Boleh pakai email yang sama dengan miliknya sendiri
            'email' => 'required|string|email|max:255|unique:users,email,' . $id,
            // Password bersifat nullable (jika kosong, berarti password tidak diganti)
            'password' => ['nullable', 'confirmed', Rules\Password::defaults()],
        ]);

        $user->name = $request->name;
        $user->email = $request->email;

        // Hanya update password jika form password diisi
        if ($request->filled('password')) {
            $user->password = Hash::make($request->password);
        }

        $user->save();

        return redirect()->route('admin.users.index')->with('success', 'Data Dokter berhasil diperbarui!');
    }

    // 6. Hapus Dokter (Delete)
    public function destroy($id)
    {
        $user = User::findOrFail($id);

        if ($user->id === Auth::id()) {
            return back()->with('error', 'Anda tidak bisa menghapus akun Anda sendiri.');
        }

        $user->delete();

        return back()->with('success', 'Akun Dokter beserta datanya berhasil dihapus.');
    }
}
