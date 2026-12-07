<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Patient;
use App\Models\Screening;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function index()
    {
        $user = Auth::user();

        // 1. Cek jika Admin
        if ($user->role === 'admin') {
            return $this->adminDashboard();
        }

        // 2. Cek jika Pasien
        if ($user->role === 'patient') {
            return $this->patientDashboard($user->id);
        }

        // 3. Sisanya (Default) adalah Dokter
        return $this->doctorDashboard($user->id);
    }

    // ==========================================
    // LOGIKA DASHBOARD ADMIN (Global)
    // ==========================================
    private function adminDashboard()
    {
        $totalDoctors = User::where('role', 'doctor')->count();
        $totalPatients = Patient::count();
        $totalScreenings = Screening::count();

        // 5 Skrining terakhir dari seluruh sistem (beserta nama dokternya)
        $recentScreenings = Screening::with(['patient', 'doctor'])
            ->latest()
            ->take(5)
            ->get()
            ->map(function ($s) {
                Carbon::setLocale('id');
                return [
                    'id' => $s->id,
                    'patient_name' => $s->patient->name,
                    'doctor_name' => $s->doctor->name, // Admin perlu tahu ini dari dokter mana
                    'prediction' => str_replace('_', ' ', $s->ai_prediction),
                    'confidence' => number_format((float) $s->confidence_score, 1),
                    'date' => $s->created_at->diffForHumans(),
                    'status' => $s->doctor_validation
                ];
            });

        return Inertia::render('Dashboard', [
            'role' => 'admin', // [UPDATE]: Mengirimkan properti role secara eksplisit
            'isAdmin' => true, // Pertahankan untuk kompatibilitas ke belakang
            'statistics' => [
                'total_doctors' => $totalDoctors,
                'total_patients' => $totalPatients,
                'total_screenings' => $totalScreenings,
            ],
            'recent_screenings' => $recentScreenings
        ]);
    }

    // ==========================================
    // LOGIKA DASHBOARD DOKTER (Personal)
    // ==========================================
    private function doctorDashboard($doctorId)
    {
        $totalPatients = Patient::where('doctor_id', $doctorId)->count();

        $patientsThisMonth = Patient::where('doctor_id', $doctorId)->whereMonth('created_at', Carbon::now()->month)->count();
        $patientsLastMonth = Patient::where('doctor_id', $doctorId)->whereMonth('created_at', Carbon::now()->subMonth()->month)->count();

        $patientTrend = $patientsLastMonth > 0 ? (($patientsThisMonth - $patientsLastMonth) / $patientsLastMonth) * 100 : 100;
        $isTrendPositive = $patientTrend > 0;
        $patientTrendText = ($isTrendPositive ? '+' : '') . round($patientTrend) . '% bulan ini';

        if ($totalPatients === 0) {
            $patientTrendText = "Belum ada data";
            $isTrendPositive = false;
        }

        $totalScreenings = Screening::where('doctor_id', $doctorId)->count();

        $criticalDetections = Screening::where('doctor_id', $doctorId)
            ->whereIn('ai_prediction', ['cataract', 'glaucoma', 'diabetic_retinopathy'])
            ->count();

        $predictionDistribution = Screening::where('doctor_id', $doctorId)
            ->select('ai_prediction', DB::raw('count(*) as total'))
            ->groupBy('ai_prediction')
            ->get()
            ->map(function ($item) use ($totalScreenings) {
                return [
                    'label' => str_replace('_', ' ', $item->ai_prediction),
                    'count' => $item->total,
                    'percentage' => $totalScreenings > 0 ? round(($item->total / $totalScreenings) * 100) : 0
                ];
            })->sortByDesc('percentage')->values();

        $recentScreenings = Screening::with('patient')
            ->where('doctor_id', $doctorId)
            ->latest()
            ->take(5)
            ->get()
            ->map(function ($s) {
                Carbon::setLocale('id');
                return [
                    'id' => $s->id,
                    'patient_name' => $s->patient->name,
                    'prediction' => str_replace('_', ' ', $s->ai_prediction),
                    'confidence' => number_format((float) $s->confidence_score, 1),
                    'date' => $s->created_at->diffForHumans(),
                    'status' => $s->doctor_validation
                ];
            });

        return Inertia::render('Dashboard', [
            'role' => 'doctor', // [UPDATE]: Mengirimkan properti role secara eksplisit
            'isAdmin' => false,
            'statistics' => [
                'total_patients' => $totalPatients,
                'patient_trend' => $patientTrendText,
                'is_trend_positive' => $isTrendPositive,
                'total_screenings' => $totalScreenings,
                'critical_detections' => $criticalDetections,
                'prediction_distribution' => $predictionDistribution,
            ],
            'recent_screenings' => $recentScreenings
        ]);
    }

    // ==========================================
    // LOGIKA DASHBOARD PASIEN (Read-Only)
    // ==========================================
    private function patientDashboard($userId)
    {
        // 1. Cari data pasien berdasarkan user_id login
        $patient = Patient::where('user_id', $userId)->first();

        // Jika karena alasan tertentu data pasien tidak ditemukan
        if (!$patient) {
            return Inertia::render('Dashboard', [
                'role' => 'patient',
                'statistics' => [
                    'total_screenings' => 0,
                    'last_screening_date' => null,
                    'pending_validations' => 0,
                ],
                'recent_screenings' => []
            ]);
        }

        // 2. Ambil statistik skrining khusus pasien ini
        $totalScreenings = Screening::where('patient_id', $patient->id)->count();

        $lastScreening = Screening::where('patient_id', $patient->id)->latest()->first();
        $lastScreeningDate = $lastScreening ? $lastScreening->created_at->format('d M Y') : null;

        $pendingValidations = Screening::where('patient_id', $patient->id)
            ->where('doctor_validation', 'pending')
            ->count();

        // 3. Ambil riwayat skrining terbaru pasien ini
        $recentScreenings = Screening::with('doctor')
            ->where('patient_id', $patient->id)
            ->latest()
            ->take(10) // Pasien bisa melihat lebih banyak riwayat (opsional)
            ->get()
            ->map(function ($s) {
                Carbon::setLocale('id');
                return [
                    'id' => $s->id,
                    'doctor_name' => $s->doctor ? $s->doctor->name : 'Sistem', // Menampilkan nama dokter pemeriksa
                    'date' => $s->created_at->format('d M Y, H:i'),
                    'status' => $s->doctor_validation,
                    // Kita tidak mengirimkan 'prediction' agar pasien tidak self-diagnose sebelum melihat detail
                ];
            });

        return Inertia::render('Dashboard', [
            'role' => 'patient', // Memberitahu React bahwa ini adalah role patient
            'statistics' => [
                'total_screenings' => $totalScreenings,
                'last_screening_date' => $lastScreeningDate,
                'pending_validations' => $pendingValidations,
            ],
            'recent_screenings' => $recentScreenings
        ]);
    }
}
