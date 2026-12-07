<?php

namespace App\Http\Controllers;

use App\Models\Patient;
use App\Models\Screening;
use App\Models\User;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;

class ScreeningController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        $query = Screening::with(['patient', 'doctor'])->latest();

        if ($user->role === 'doctor') {
            $query->where('doctor_id', $user->id);
        } elseif ($user->role === 'patient') {
            $patientRecord = Patient::where('user_id', $user->id)->first();
            if ($patientRecord) {
                $query->where('patient_id', $patientRecord->id);
            } else {
                $query->where('id', 0);
            }
        }

        $screenings = $query->get();

        return Inertia::render('Screenings/Index', [
            'screenings' => $screenings,
            'userRole' => $user->role,
        ]);
    }

    public function create()
    {
        if (Auth::user()->role === 'admin' || Auth::user()->role === 'patient') {
            return redirect()->route('dashboard')->with('error', 'Akses Ditolak: Hanya Dokter yang dapat melakukan skrining klinis.');
        }

        $patients = Patient::where('doctor_id', Auth::id())->get(['id', 'name', 'nik']);

        return Inertia::render('Screenings/Create', [
            'patients' => $patients,
        ]);
    }

    // =========================================================================
    // FASE 1: ANALISIS GAMBAR OLEH AI (Metode ini WAJIB ADA)
    // =========================================================================
    public function analyze(Request $request)
    {
        $request->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg|max:5120',
        ]);

        try {
            $file = $request->file('image');
            $extension = $file->getClientOriginalExtension();
            $tempFileName = 'temp_'.Str::random(10).'_'.time().'.'.$extension;

            // Simpan gambar secara lokal dulu
            $imagePath = $file->storeAs('screenings', $tempFileName, 'public');
            $absolutePath = storage_path('app/public/'.$imagePath);

            // Kirim gambar ke API FastAPI
            $response = Http::attach(
                'file',
                file_get_contents($absolutePath),
                $tempFileName
            )->post('http://127.0.0.1:8001/predict');

            if ($response->failed()) {
                Storage::disk('public')->delete($imagePath);

                return response()->json(['error' => 'Gagal terhubung ke AI Engine (FastAPI).'], 500);
            }

            $aiResult = $response->json();

            if (! isset($aiResult['status'])) {
                Storage::disk('public')->delete($imagePath);

                return response()->json(['error' => 'Respons tidak valid dari AI Engine.'], 500);
            }

            if ($aiResult['status'] === 'low_confidence') {
                Storage::disk('public')->delete($imagePath);

                return response()->json(['error' => $aiResult['message']], 400);
            }

            // Berhasil, kembalikan ke React untuk ditampilkan sebelum di-save
            return response()->json([
                'temp_image_path' => $imagePath,
                'ai_prediction' => $aiResult['prediction'],
                'confidence_score' => floatval(str_replace('%', '', $aiResult['confidence'])),
                'gradcam_image' => $aiResult['gradcam_image'],
                'details' => $aiResult['details'],
            ]);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Kesalahan Server: '.$e->getMessage()], 500);
        }
    }

    // =========================================================================
    // FASE 2: SIMPAN DATABASE DAN RENAME GAMBAR
    // =========================================================================
    public function store(Request $request)
    {
        if (Auth::user()->role === 'admin' || Auth::user()->role === 'patient') {
            return redirect()->route('dashboard')->with('error', 'Akses Ditolak: Anda tidak diizinkan membuat rekam medis.');
        }

        $request->validate([
            'patient_mode' => 'required|in:existing,new',
            'temp_image_path' => 'required|string', // Pastikan data dari React diterima
            'ai_prediction' => 'required|string',
            'confidence_score' => 'required|numeric',
            'gradcam_image' => 'required|string',
            'details' => 'required|array',

            // Validasi data pasien
            'patient_id' => 'required_if:patient_mode,existing',
            'nik' => 'required_if:patient_mode,new|nullable|string|size:16',
            'name' => 'required_if:patient_mode,new|nullable|string|max:255',
            'gender' => 'nullable|in:L,P',
            'date_of_birth' => 'nullable|date|before:today',
            'address' => 'nullable|string|max:500',
        ]);

        DB::beginTransaction();

        try {
            $patientId = $request->patient_id;
            $patientNik = '';
            $patientName = '';

            if ($request->patient_mode === 'new') {
                $existingPatient = Patient::where('nik', $request->nik)->first();

                if ($existingPatient) {
                    $patientId = $existingPatient->id;
                    $patientNik = $existingPatient->nik;
                    $patientName = $existingPatient->name;
                } else {
                    $userPatient = User::create([
                        'name' => $request->name,
                        'email' => $request->nik.'@gmail.com',
                        'password' => Hash::make($request->nik),
                        'role' => 'patient',
                    ]);

                    $patient = Patient::create([
                        'user_id' => $userPatient->id,
                        'nik' => $request->nik,
                        'name' => $request->name,
                        'gender' => $request->gender ?? 'L',
                        'date_of_birth' => $request->date_of_birth ?? now()->subYears(20)->format('Y-m-d'),
                        'address' => $request->address ?? '-',
                        'doctor_id' => Auth::id(),
                    ]);

                    $patientId = $patient->id;
                    $patientNik = $patient->nik;
                    $patientName = $patient->name;
                }
            } else {
                $existingPatient = Patient::findOrFail($patientId);
                $patientNik = $existingPatient->nik;
                $patientName = $existingPatient->name;
            }

            // --- RENAME FILE GAMBAR ---
            $tempPath = $request->temp_image_path; // contoh: screenings/temp_123.jpg
            $extension = pathinfo($tempPath, PATHINFO_EXTENSION);

            $formattedName = Str::slug($patientName, '_');
            $newFileName = $patientNik.'_'.$formattedName.'.'.$extension;
            $finalPath = 'screenings/'.$newFileName;

            // Pindahkan/Rename dari file sementara ke file permanen
            if (Storage::disk('public')->exists($tempPath)) {
                if (Storage::disk('public')->exists($finalPath)) {
                    Storage::disk('public')->delete($finalPath); // Cegah duplikasi file dengan NIK sama
                }
                Storage::disk('public')->move($tempPath, $finalPath);
            } else {
                throw new \Exception("File gambar sementara ($tempPath) tidak ditemukan.");
            }

            // --- SIMPAN SKRINING ---
            $screening = Screening::create([
                'patient_id' => $patientId,
                'doctor_id' => Auth::id(),
                'original_image_path' => $finalPath, // Menggunakan path baru
                'gradcam_image_base64' => $request->gradcam_image,
                'ai_prediction' => $request->ai_prediction,
                'confidence_score' => $request->confidence_score,
                'all_probabilities' => $request->details,
                'doctor_validation' => 'pending',
            ]);

            DB::commit();

            return redirect()->route('screenings.show', $screening->id)->with([
                'success' => 'Data Pasien, Akun Login, dan Skrining berhasil disimpan!',
            ]);
        } catch (\Exception $e) {
            DB::rollBack();

            return back()->withErrors(['error' => 'Terjadi kesalahan sistem: '.$e->getMessage()]);
        }
    }

    public function show($id)
    {
        $screening = Screening::with('patient')->findOrFail($id);
        $user = Auth::user();

        $canAccess = false;
        if ($user->role === 'admin') {
            $canAccess = true;
        } elseif ($user->role === 'doctor' && $screening->doctor_id === $user->id) {
            $canAccess = true;
        } elseif ($user->role === 'patient') {
            $patientRecord = Patient::where('user_id', $user->id)->first();
            if ($patientRecord && $screening->patient_id === $patientRecord->id) {
                $canAccess = true;
            }
        }

        if (! $canAccess) {
            return redirect()->route('dashboard')->with('error', 'Akses Ditolak: Anda tidak memiliki izin melihat data ini.');
        }

        return Inertia::render('Screenings/Show', [
            'screening' => $screening,
            'originalImageUrl' => asset('storage/'.$screening->original_image_path),
            'userRole' => $user->role,
        ]);
    }

    public function validateResult(Request $request, $id)
    {
        $screening = Screening::findOrFail($id);

        if (Auth::user()->role !== 'doctor') {
            return back()->with('error', 'Hanya dokter yang memiliki wewenang untuk melakukan validasi klinis.');
        }

        if ($screening->doctor_id !== Auth::id()) {
            abort(403, 'Unauthorized action.');
        }

        $request->validate([
            'doctor_validation' => 'required|in:approved,rejected,corrected',
            'corrected_label' => 'required_if:doctor_validation,corrected',
            'doctor_notes' => 'nullable|string|max:1000',
        ]);

        $screening->update([
            'doctor_validation' => $request->doctor_validation,
            'corrected_label' => $request->doctor_validation === 'corrected' ? $request->corrected_label : null,
            'doctor_notes' => $request->doctor_notes,
        ]);

        return back()->with('success', 'Validasi berhasil disimpan!');
    }

    public function print($id)
    {
        $screening = Screening::with(['patient', 'doctor'])->findOrFail($id);
        $user = Auth::user();

        $canAccess = false;
        if ($user->role === 'admin') {
            $canAccess = true;
        } elseif ($user->role === 'doctor' && $screening->doctor_id === $user->id) {
            $canAccess = true;
        } elseif ($user->role === 'patient') {
            $patientRecord = Patient::where('user_id', $user->id)->first();
            if ($patientRecord && $screening->patient_id === $patientRecord->id) {
                $canAccess = true;
            }
        }

        if (! $canAccess) {
            return back()->with('error', 'Akses Ditolak: Anda tidak dapat mencetak dokumen ini.');
        }

        $originalImagePath = storage_path('app/public/'.$screening->original_image_path);
        $originalImageBase64 = '';
        if (file_exists($originalImagePath)) {
            $imageType = pathinfo($originalImagePath, PATHINFO_EXTENSION);
            $imageData = file_get_contents($originalImagePath);
            $originalImageBase64 = 'data:image/'.$imageType.';base64,'.base64_encode($imageData);
        }

        $pdf = Pdf::setOptions([
            'isHtml5ParserEnabled' => true,
            'isRemoteEnabled' => true,
        ])->loadView('pdf.screening_report', [
            'screening' => $screening,
            'originalImageBase64' => $originalImageBase64,
        ]);

        $pdf->setPaper('a4', 'portrait');

        $fileName = 'Laporan_Skrining_'.str_replace(' ', '_', $screening->patient->name).'_'.date('Ymd').'.pdf';

        return $pdf->stream($fileName);
    }
}
