import React from "react";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { PageProps } from "@/types";
import { Head, Link } from "@inertiajs/react";
import { motion } from "framer-motion";
import {
    IconUsers,
    IconReportMedical,
    IconActivity,
    IconPlus,
    IconScanEye,
    IconTrendingUp,
    IconTrendingDown,
    IconMinus,
    IconChevronRight,
    IconClockHour4,
    IconChecks,
    IconChartPie,
    IconUserShield,
    IconStethoscope,
    IconCalendarEvent,
    IconShieldCheck,
    IconFileDescription,
} from "@tabler/icons-react";

// --- TYPES ---
interface RecentScreening {
    id: number;
    patient_name?: string;
    doctor_name?: string;
    prediction: string;
    confidence: string;
    date: string;
    status: string;
}

interface PredictionChart {
    label: string;
    count: number;
    percentage: number;
}

interface DashboardProps extends PageProps {
    role: "admin" | "doctor" | "patient";
    isAdmin?: boolean;
    statistics: any;
    recent_screenings: RecentScreening[];
}

const Dashboard = ({
    auth,
    role,
    isAdmin,
    statistics,
    recent_screenings,
}: DashboardProps) => {
    // =========================================================================
    // 1. TAMPILAN KHUSUS PASIEN (Read-Only & Informatif)
    // =========================================================================
    if (role === "patient") {
        const patientStats = [
            {
                title: "Total Pemeriksaan",
                value: statistics.total_screenings || "0",
                desc: "Seluruh riwayat skrining",
                icon: <IconActivity size={32} stroke={1.5} />,
                gradient: "from-blue-500 to-blue-700 shadow-blue-500/30",
            },
            {
                title: "Pemeriksaan Terakhir",
                value: statistics.last_screening_date || "-",
                desc: "Jadwal kunjungan terakhir",
                icon: <IconCalendarEvent size={32} stroke={1.5} />,
                gradient: "from-teal-500 to-emerald-600 shadow-teal-500/30",
            },
            {
                title: "Status Validasi",
                value:
                    statistics.pending_validations > 0 ? "Menunggu" : "Selesai",
                desc:
                    statistics.pending_validations > 0
                        ? "Dokter sedang meninjau"
                        : "Semua hasil telah divalidasi",
                icon: <IconShieldCheck size={32} stroke={1.5} />,
                gradient:
                    statistics.pending_validations > 0
                        ? "from-amber-500 to-orange-600 shadow-amber-500/30"
                        : "from-indigo-500 to-purple-600 shadow-indigo-500/30",
            },
        ];

        return (
            <>
                <Head title="Dashboard Pasien" />
                <div className="mx-auto space-y-8 max-w-7xl">
                    {/* Welcome Banner Pasien */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="relative overflow-hidden transition-colors border shadow-lg bg-gradient-to-br from-slate-800 to-slate-900 dark:from-slate-900 dark:to-black rounded-3xl border-slate-700 shadow-slate-900/20"
                    >
                        <div className="absolute top-0 right-0 w-[400px] h-[400px] -translate-y-1/2 translate-x-1/3 rounded-full bg-gradient-to-br from-blue-500/20 to-teal-500/20 blur-3xl pointer-events-none"></div>
                        <div className="relative z-10 p-8 sm:p-10">
                            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                                Halo, {auth.user.name}! 👋
                            </h2>
                            <p className="max-w-2xl mt-3 text-base leading-relaxed text-slate-300">
                                Selamat datang di portal rekam medis mata Anda.
                                Di sini Anda dapat melihat seluruh riwayat
                                skrining RetinaScan AI dan membaca catatan
                                diagnosis langsung dari dokter yang menangani
                                Anda.
                            </p>
                        </div>
                    </motion.div>

                    {/* Stats Cards Pasien */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
                        {patientStats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 + 0.1 }}
                                className={`relative overflow-hidden p-6 transition-all rounded-3xl bg-gradient-to-br ${stat.gradient} shadow-xl hover:shadow-2xl hover:-translate-y-1 group`}
                            >
                                <div
                                    className="absolute pointer-events-none top-4 right-4 opacity-20"
                                    style={{
                                        backgroundImage:
                                            "radial-gradient(circle, white 2px, transparent 2px)",
                                        backgroundSize: "12px 12px",
                                        width: "60px",
                                        height: "60px",
                                    }}
                                ></div>
                                <div className="relative z-10 flex flex-col justify-between h-full gap-4">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <h3 className="text-sm font-bold tracking-wider uppercase text-white/80">
                                                {stat.title}
                                            </h3>
                                            <p className="mt-1 text-3xl font-black text-white sm:text-4xl drop-shadow-sm">
                                                {stat.value}
                                            </p>
                                        </div>
                                        <div className="flex items-center justify-center text-white transition-transform duration-300 border shadow-inner w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl border-white/10 group-hover:scale-110 group-hover:rotate-12">
                                            {stat.icon}
                                        </div>
                                    </div>
                                    <div className="text-sm font-medium text-white/90">
                                        {stat.desc}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Tabel Riwayat Pasien */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="space-y-4"
                    >
                        <h3 className="px-1 text-lg font-bold text-slate-900 dark:text-white">
                            Riwayat Skrining Saya
                        </h3>
                        <div className="overflow-hidden bg-white border shadow-sm rounded-3xl dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                            {recent_screenings.length === 0 ? (
                                <div className="flex flex-col items-center justify-center p-12 text-center">
                                    <div className="flex items-center justify-center w-20 h-20 mb-4 rounded-full bg-slate-50 dark:bg-slate-800">
                                        <IconFileDescription
                                            size={40}
                                            className="text-slate-400"
                                            stroke={1.5}
                                        />
                                    </div>
                                    <p className="text-lg font-bold text-slate-900 dark:text-white">
                                        Belum Ada Rekam Medis
                                    </p>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Anda belum memiliki riwayat skrining
                                        mata di sistem kami.
                                    </p>
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm text-left whitespace-nowrap">
                                        <thead className="text-xs font-bold tracking-wider uppercase border-b bg-slate-50 text-slate-500 dark:bg-slate-800/50 dark:text-slate-400 border-slate-200 dark:border-slate-800">
                                            <tr>
                                                <th className="px-6 py-5">
                                                    Tanggal
                                                </th>
                                                <th className="px-6 py-5">
                                                    Dokter Pemeriksa
                                                </th>
                                                <th className="px-6 py-5">
                                                    Status Validasi
                                                </th>
                                                <th className="px-6 py-5 text-right">
                                                    Aksi
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                            {recent_screenings.map(
                                                (screening) => (
                                                    <tr
                                                        key={screening.id}
                                                        className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50 group"
                                                    >
                                                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                                                            {screening.date}
                                                        </td>
                                                        <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                                                            {screening.doctor_name ||
                                                                "-"}
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            {screening.status ===
                                                            "pending" ? (
                                                                <span className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400 text-xs font-bold px-3 py-1.5 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
                                                                    <IconClockHour4
                                                                        size={
                                                                            14
                                                                        }
                                                                    />{" "}
                                                                    Menunggu
                                                                    Tinjauan
                                                                </span>
                                                            ) : screening.status ===
                                                              "rejected" ? (
                                                                <span className="inline-flex items-center gap-1.5 text-red-600 dark:text-red-400 text-xs font-bold px-3 py-1.5 bg-red-100 dark:bg-red-900/30 rounded-lg">
                                                                    <IconMinus
                                                                        size={
                                                                            14
                                                                        }
                                                                    />{" "}
                                                                    Ditolak/Dibatalkan
                                                                </span>
                                                            ) : (
                                                                <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 text-xs font-bold px-3 py-1.5 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                                                                    <IconChecks
                                                                        size={
                                                                            14
                                                                        }
                                                                    />{" "}
                                                                    Selesai
                                                                    Divalidasi
                                                                </span>
                                                            )}
                                                        </td>
                                                        <td className="px-6 py-4 text-right">
                                                            <Link
                                                                href={route(
                                                                    "screenings.show",
                                                                    screening.id,
                                                                )}
                                                                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold transition-colors bg-white border rounded-xl text-slate-700 hover:bg-slate-50 hover:text-primary-600 border-slate-200 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-primary-400"
                                                            >
                                                                Lihat Hasil{" "}
                                                                <IconChevronRight
                                                                    size={14}
                                                                />
                                                            </Link>
                                                        </td>
                                                    </tr>
                                                ),
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            </>
        );
    }

    // =========================================================================
    // 2. TAMPILAN DASHBOARD ADMIN
    // =========================================================================
    if (role === "admin" || isAdmin) {
        const adminStats = [
            {
                title: "Total Dokter",
                value: statistics.total_doctors?.toLocaleString() || "0",
                icon: <IconStethoscope size={32} stroke={1.5} />,
                gradient: "from-blue-500 to-blue-700 shadow-blue-500/30",
            },
            {
                title: "Total Pasien Sistem",
                value: statistics.total_patients?.toLocaleString() || "0",
                icon: <IconUsers size={32} stroke={1.5} />,
                gradient:
                    "from-emerald-500 to-emerald-700 shadow-emerald-500/30",
            },
            {
                title: "Total Skrining Global",
                value: statistics.total_screenings.toLocaleString() || "0",
                icon: <IconActivity size={32} stroke={1.5} />,
                gradient: "from-purple-500 to-purple-700 shadow-purple-500/30",
            },
        ];

        return (
            <>
                <Head title="Admin Dashboard" />

                <div className="mx-auto space-y-8 max-w-7xl">
                    {/* Welcome Banner Admin (Style Dipertahankan) */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="relative overflow-hidden transition-colors border shadow-lg bg-gradient-to-br from-primary-700 via-primary-600 to-indigo-800 rounded-3xl border-primary-500/30 shadow-primary-600/20"
                    >
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] -translate-y-1/3 translate-x-1/3 rounded-full bg-gradient-to-br from-blue-400 to-primary-300 opacity-20 blur-3xl pointer-events-none"></div>
                        <div className="absolute bottom-0 left-0 rounded-full pointer-events-none w-96 h-96 translate-y-1/3 -translate-x-1/4 bg-gradient-to-tr from-indigo-500 to-purple-400 opacity-20 blur-3xl"></div>

                        <div className="relative z-10 flex flex-col items-start justify-between p-8 sm:flex-row sm:items-center sm:p-10">
                            <div className="max-w-2xl">
                                <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl drop-shadow-md">
                                    Pusat Kendali Sistem AI
                                </h2>
                                <p className="mt-4 text-base font-medium leading-relaxed text-blue-50/90 sm:text-lg">
                                    Halo, <strong>{auth.user.name}</strong>.
                                    Anda saat ini sedang memantau{" "}
                                    <strong className="text-white bg-white/10 px-2.5 py-1 rounded-lg">
                                        {statistics.total_doctors} Tenaga Medis
                                    </strong>{" "}
                                    aktif yang beroperasi dalam sistem
                                    RetinaScan.
                                </p>
                            </div>
                            <div className="mt-8 shrink-0 sm:mt-0">
                                <Link
                                    href={route("admin.doctors.create")}
                                    className="inline-flex items-center gap-2 px-8 py-4 text-sm font-bold transition-all bg-white shadow-xl rounded-2xl text-primary-700 hover:bg-slate-50 hover:scale-105 focus:ring-4 focus:ring-white/20"
                                >
                                    <IconUserShield size={22} />
                                    Tambah Dokter Baru
                                </Link>
                            </div>
                        </div>
                    </motion.div>

                    {/* Statistik Cards Admin */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
                        {adminStats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 + 0.2 }}
                                className={`relative overflow-hidden p-6 transition-all rounded-3xl bg-gradient-to-br ${stat.gradient} shadow-xl hover:shadow-2xl hover:-translate-y-1 group`}
                            >
                                {/* Pola Dot-dot kecil di pojok kanan atas */}
                                <div
                                    className="absolute transition-opacity duration-500 pointer-events-none top-4 right-4 opacity-20 group-hover:opacity-40"
                                    style={{
                                        backgroundImage:
                                            "radial-gradient(circle, white 2px, transparent 2px)",
                                        backgroundSize: "12px 12px",
                                        width: "60px",
                                        height: "60px",
                                    }}
                                ></div>
                                {/* Cahaya Halus di pojok kiri bawah */}
                                <div className="absolute w-32 h-32 transition-transform duration-700 rounded-full pointer-events-none -bottom-6 -left-6 bg-white/10 blur-2xl group-hover:scale-150"></div>

                                <div className="relative z-10 flex items-center justify-between">
                                    <div>
                                        <h3 className="text-sm font-bold tracking-wider uppercase text-white/80">
                                            {stat.title}
                                        </h3>
                                        <p className="mt-1 text-4xl font-black text-white drop-shadow-sm">
                                            {stat.value}
                                        </p>
                                    </div>
                                    {/* Icon Container dengan efek Glassmorphism & Animasi Hover */}
                                    <div className="flex items-center justify-center w-16 h-16 text-white transition-transform duration-300 border shadow-inner bg-white/20 backdrop-blur-md rounded-2xl group-hover:scale-110 group-hover:rotate-12 border-white/10">
                                        {stat.icon}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Tabel Aktivitas Global Admin */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="space-y-4"
                    >
                        <div className="flex items-center justify-between px-1">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                Aktivitas Skrining Terbaru (Seluruh Sistem)
                            </h3>
                            <Link
                                href={route("screenings.index")}
                                className="text-sm font-bold text-primary-600 hover:text-primary-700 dark:text-primary-400"
                            >
                                Lihat Semua
                            </Link>
                        </div>
                        <div className="overflow-hidden bg-white border shadow-sm rounded-3xl dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                            {recent_screenings.length === 0 ? (
                                <div className="p-10 text-center text-slate-500 dark:text-slate-400">
                                    Belum ada aktivitas skrining di seluruh
                                    sistem.
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm text-left whitespace-nowrap">
                                        <thead className="text-xs font-bold tracking-wider uppercase border-b bg-slate-50 text-slate-500 dark:bg-slate-800/50 dark:text-slate-400 border-slate-200 dark:border-slate-800">
                                            <tr>
                                                <th className="px-6 py-4">
                                                    Pasien
                                                </th>
                                                <th className="px-6 py-4">
                                                    Ditangani Oleh (Dokter)
                                                </th>
                                                <th className="px-6 py-4">
                                                    Prediksi AI
                                                </th>
                                                <th className="px-6 py-4">
                                                    Status Validasi
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                            {recent_screenings.map(
                                                (screening) => (
                                                    <tr
                                                        key={screening.id}
                                                        className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50 group"
                                                    >
                                                        <td className="px-6 py-4">
                                                            <div className="font-bold text-slate-900 dark:text-white">
                                                                {
                                                                    screening.patient_name
                                                                }
                                                            </div>
                                                            <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                                                {screening.date}
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4 font-medium text-slate-700 dark:text-slate-300">
                                                            {screening.doctor_name ||
                                                                "Tidak diketahui"}
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            <div className="mb-1 font-bold capitalize text-slate-900 dark:text-white">
                                                                {
                                                                    screening.prediction
                                                                }
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            {screening.status ===
                                                            "pending" ? (
                                                                <span className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400 text-xs font-bold px-2.5 py-1.5 bg-amber-100 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800/50 rounded-lg">
                                                                    <IconClockHour4
                                                                        size={
                                                                            14
                                                                        }
                                                                    />{" "}
                                                                    Menunggu
                                                                </span>
                                                            ) : screening.status ===
                                                              "rejected" ? (
                                                                <span className="inline-flex items-center gap-1.5 text-red-600 dark:text-red-400 text-xs font-bold px-2.5 py-1.5 bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800/50 rounded-lg">
                                                                    <IconMinus
                                                                        size={
                                                                            14
                                                                        }
                                                                    />{" "}
                                                                    Ditolak
                                                                </span>
                                                            ) : (
                                                                <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 text-xs font-bold px-2.5 py-1.5 bg-emerald-100 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800/50 rounded-lg">
                                                                    <IconChecks
                                                                        size={
                                                                            14
                                                                        }
                                                                    />{" "}
                                                                    Divalidasi
                                                                </span>
                                                            )}
                                                        </td>
                                                    </tr>
                                                ),
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            </>
        );
    }

    // =========================================================================
    // 3. TAMPILAN DASHBOARD DOKTER (Bawaan Asli yang Anda Inginkan)
    // =========================================================================
    const stats = [
        {
            title: "Total Pasien",
            value: statistics.total_patients?.toLocaleString() || "0",
            trend: statistics.patient_trend,
            isTrendPositive: statistics.is_trend_positive,
            icon: <IconUsers size={32} stroke={1.5} />,
            gradient: "from-blue-500 to-blue-700 shadow-blue-500/30",
        },
        {
            title: "Total Skrining AI",
            value: statistics.total_screenings?.toLocaleString() || "0",
            trend: "Semua rekam medis",
            isTrendPositive: null,
            icon: <IconScanEye size={32} stroke={1.5} />,
            gradient: "from-purple-500 to-purple-700 shadow-purple-500/30",
        },
        {
            title: "Deteksi Kritis",
            value: statistics.critical_detections?.toLocaleString() || "0",
            trend: "Glaukoma / Katarak / DR",
            isTrendPositive: null,
            icon: <IconActivity size={32} stroke={1.5} />,
            gradient: "from-rose-500 to-rose-700 shadow-rose-500/30",
        },
    ];

    const getTrendIcon = (isPositive: boolean | null | undefined) => {
        if (isPositive === null || isPositive === undefined) return null;
        if (isPositive)
            return <IconTrendingUp size={16} className="text-white" />;
        if (!isPositive && (statistics.total_patients || 0) > 0)
            return <IconTrendingDown size={16} className="text-white" />;
        return <IconMinus size={16} className="text-white/60" />;
    };

    // Helper untuk memberikan warna berbeda pada setiap jenis penyakit di grafik
    const getChartColor = (label: string) => {
        const text = label.toLowerCase();
        if (text.includes("normal")) return "bg-emerald-500";
        if (text.includes("katarak") || text.includes("cataract"))
            return "bg-amber-500";
        if (text.includes("glaukoma") || text.includes("glaucoma"))
            return "bg-red-500";
        if (text.includes("diabetik") || text.includes("diabetic"))
            return "bg-purple-500";
        return "bg-blue-500"; // Default
    };

    return (
        <>
            <Head title="Dashboard" />

            <div className="mx-auto space-y-8 max-w-7xl">
                {/* 1. Welcome Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="relative overflow-hidden transition-colors border shadow-lg bg-gradient-to-br from-primary-700 via-primary-600 to-indigo-800 rounded-3xl border-primary-500/30 dark:border-transparent shadow-primary-600/20 dark:shadow-none"
                >
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] -translate-y-1/3 translate-x-1/3 rounded-full bg-gradient-to-br from-blue-400 to-primary-300 opacity-20 blur-3xl pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 rounded-full pointer-events-none w-96 h-96 translate-y-1/3 -translate-x-1/4 bg-gradient-to-tr from-indigo-500 to-purple-400 opacity-20 blur-3xl"></div>

                    <div className="relative z-10 flex flex-col items-start justify-between p-8 sm:flex-row sm:items-center sm:p-10">
                        <div className="max-w-2xl">
                            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl drop-shadow-md">
                                Selamat Datang, dr. {auth.user.name}!
                            </h2>
                            <p className="mt-4 text-base font-medium leading-relaxed text-blue-50/90 sm:text-lg">
                                Sistem AI RetinaScan siap membantu analisis
                                citra fundus Anda hari ini. Anda telah menangani{" "}
                                <strong className="text-white bg-white/10 px-2.5 py-1 rounded-lg">
                                    {statistics.total_patients} pasien
                                </strong>{" "}
                                dengan{" "}
                                <strong className="text-white bg-white/10 px-2.5 py-1 rounded-lg">
                                    {statistics.total_screenings} total skrining
                                </strong>
                                .
                            </p>
                        </div>
                        <div className="mt-8 shrink-0 sm:mt-0">
                            <Link
                                href={route("screenings.create")}
                                className="inline-flex items-center gap-2 px-8 py-4 text-sm font-bold transition-all bg-white shadow-xl rounded-2xl text-primary-700 hover:bg-slate-50 hover:scale-105 focus:ring-4 focus:ring-white/20"
                            >
                                <IconScanEye size={22} />
                                Lakukan Skrining Baru
                            </Link>
                        </div>
                    </div>
                </motion.div>

                {/* 2. Statistik Cards */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 + 0.2 }}
                            className={`relative overflow-hidden p-6 transition-all rounded-3xl bg-gradient-to-br ${stat.gradient} shadow-xl hover:shadow-2xl hover:-translate-y-1 group`}
                        >
                            {/* Pola Dot-dot kecil di pojok kanan atas */}
                            <div
                                className="absolute transition-opacity duration-500 pointer-events-none top-4 right-4 opacity-20 group-hover:opacity-40"
                                style={{
                                    backgroundImage:
                                        "radial-gradient(circle, white 2px, transparent 2px)",
                                    backgroundSize: "12px 12px",
                                    width: "60px",
                                    height: "60px",
                                }}
                            ></div>
                            {/* Cahaya Halus di pojok kiri bawah */}
                            <div className="absolute w-32 h-32 transition-transform duration-700 rounded-full pointer-events-none -bottom-6 -left-6 bg-white/10 blur-2xl group-hover:scale-150"></div>

                            <div className="relative z-10 flex flex-col justify-between h-full">
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <h3 className="text-sm font-bold tracking-wider uppercase text-white/80">
                                            {stat.title}
                                        </h3>
                                        <p className="mt-1 text-4xl font-black text-white drop-shadow-sm">
                                            {stat.value}
                                        </p>
                                    </div>
                                    {/* Icon Container dengan efek Glassmorphism & Animasi Hover */}
                                    <div className="flex items-center justify-center w-16 h-16 text-white transition-transform duration-300 border shadow-inner bg-white/20 backdrop-blur-md rounded-2xl group-hover:scale-110 group-hover:rotate-12 border-white/10">
                                        {stat.icon}
                                    </div>
                                </div>
                                <div className="flex items-center gap-1.5 text-xs font-bold text-white/90 bg-white/10 w-fit px-3 py-1.5 rounded-lg backdrop-blur-sm">
                                    {getTrendIcon(stat.isTrendPositive)}
                                    <span>{stat.trend}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* 3. Area Bawah */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    {/* --- Kolom Kiri: Aksi Cepat & GRAFIK (Span 1) --- */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="space-y-6 lg:col-span-1"
                    >
                        {/* Aksi Cepat */}
                        <div className="grid grid-cols-1 gap-4">
                            <Link
                                href={route("patients.create")}
                                className="flex items-center gap-4 p-4 transition-colors bg-white border shadow-sm group rounded-2xl dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-primary-500"
                            >
                                <div className="flex items-center justify-center w-12 h-12 transition-colors bg-slate-100 rounded-xl text-slate-600 group-hover:bg-primary-100 group-hover:text-primary-600 dark:bg-slate-800 dark:text-slate-400 dark:group-hover:bg-primary-900/50 dark:group-hover:text-primary-400">
                                    <IconPlus size={24} />
                                </div>
                                <div>
                                    <span className="block font-bold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400">
                                        Registrasi Pasien
                                    </span>
                                    <span className="text-xs font-medium text-slate-500">
                                        Daftarkan pasien baru
                                    </span>
                                </div>
                            </Link>

                            <Link
                                href={route("screenings.index")}
                                className="flex items-center gap-4 p-4 transition-colors bg-white border shadow-sm group rounded-2xl dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-primary-500"
                            >
                                <div className="flex items-center justify-center w-12 h-12 transition-colors bg-slate-100 rounded-xl text-slate-600 group-hover:bg-primary-100 group-hover:text-primary-600 dark:bg-slate-800 dark:text-slate-400 dark:group-hover:bg-primary-900/50 dark:group-hover:text-primary-400">
                                    <IconReportMedical size={24} />
                                </div>
                                <div>
                                    <span className="block font-bold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400">
                                        Lihat Riwayat
                                    </span>
                                    <span className="text-xs font-medium text-slate-500">
                                        Kelola skrining medis
                                    </span>
                                </div>
                            </Link>
                        </div>

                        {/* Grafik Distribusi AI */}
                        <div className="p-6 bg-white border shadow-sm rounded-3xl dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                            <div className="flex items-center gap-2 mb-6">
                                <div className="p-2 text-indigo-600 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 dark:text-indigo-400">
                                    <IconChartPie size={20} />
                                </div>
                                <h3 className="font-bold text-slate-900 dark:text-white">
                                    Distribusi Prediksi AI
                                </h3>
                            </div>

                            <div className="space-y-5">
                                {statistics.prediction_distribution?.length ===
                                0 ? (
                                    <p className="py-4 text-sm text-center text-slate-500 dark:text-slate-400">
                                        Belum ada data skrining untuk
                                        ditampilkan.
                                    </p>
                                ) : (
                                    statistics.prediction_distribution?.map(
                                        (item: any, i: number) => (
                                            <div key={i} className="group">
                                                <div className="flex justify-between mb-2 text-sm">
                                                    <span className="font-bold capitalize text-slate-700 dark:text-slate-300">
                                                        {item.label}
                                                    </span>
                                                    <span className="font-black text-slate-900 dark:text-white">
                                                        {item.percentage}%{" "}
                                                        <span className="text-xs font-normal text-slate-400">
                                                            ({item.count})
                                                        </span>
                                                    </span>
                                                </div>
                                                <div className="w-full h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{
                                                            width: `${item.percentage}%`,
                                                        }}
                                                        transition={{
                                                            duration: 1,
                                                            delay:
                                                                0.5 + i * 0.1,
                                                            ease: "easeOut",
                                                        }}
                                                        className={`h-full rounded-full ${getChartColor(item.label)} relative overflow-hidden`}
                                                    >
                                                        <div className="absolute top-0 left-0 w-full h-full bg-white/20 animate-pulse"></div>
                                                    </motion.div>
                                                </div>
                                            </div>
                                        ),
                                    )
                                )}
                            </div>
                        </div>
                    </motion.div>

                    {/* --- Kolom Kanan: Skrining Terakhir (Span 2) --- */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 }}
                        className="space-y-4 lg:col-span-2"
                    >
                        <div className="flex items-center justify-between px-1">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                Aktivitas Skrining Terakhir
                            </h3>
                            <Link
                                href={route("screenings.index")}
                                className="text-sm font-bold text-primary-600 hover:text-primary-700 dark:text-primary-400"
                            >
                                Lihat Semua
                            </Link>
                        </div>

                        <div className="overflow-hidden bg-white border shadow-sm rounded-3xl dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                            {recent_screenings.length === 0 ? (
                                <div className="flex flex-col items-center p-10 text-center">
                                    <div className="flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-slate-50 dark:bg-slate-800">
                                        <IconScanEye
                                            size={32}
                                            className="text-slate-400"
                                        />
                                    </div>
                                    <p className="mb-1 text-sm font-bold text-slate-900 dark:text-white">
                                        Belum Ada Aktivitas
                                    </p>
                                    <p className="text-sm text-slate-500">
                                        Hasil skrining AI terbaru akan muncul di
                                        sini.
                                    </p>
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm text-left whitespace-nowrap">
                                        <thead className="text-xs font-bold tracking-wider uppercase border-b bg-slate-50 text-slate-500 dark:bg-slate-800/50 dark:text-slate-400 border-slate-200 dark:border-slate-800">
                                            <tr>
                                                <th className="px-6 py-4">
                                                    Pasien
                                                </th>
                                                <th className="px-6 py-4">
                                                    Prediksi AI
                                                </th>
                                                <th className="px-6 py-4">
                                                    Status Validasi
                                                </th>
                                                <th className="px-6 py-4 text-right">
                                                    Aksi
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                            {recent_screenings.map(
                                                (screening) => (
                                                    <tr
                                                        key={screening.id}
                                                        className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50 group"
                                                    >
                                                        <td className="px-6 py-4">
                                                            <div className="font-bold text-slate-900 dark:text-white">
                                                                {
                                                                    screening.patient_name
                                                                }
                                                            </div>
                                                            <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                                                {screening.date}
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            <div className="mb-1 font-bold capitalize text-slate-900 dark:text-white">
                                                                {
                                                                    screening.prediction
                                                                }
                                                            </div>
                                                            <div className="flex items-center gap-2">
                                                                <div className="w-12 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                                                    <div
                                                                        className="h-full rounded-full bg-primary-500"
                                                                        style={{
                                                                            width: `${screening.confidence}%`,
                                                                        }}
                                                                    ></div>
                                                                </div>
                                                                <span className="text-[10px] font-bold text-primary-600 dark:text-primary-400">
                                                                    {
                                                                        screening.confidence
                                                                    }
                                                                    %
                                                                </span>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            {screening.status ===
                                                            "pending" ? (
                                                                <span className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400 text-xs font-bold px-2.5 py-1.5 bg-amber-100 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800/50 rounded-lg">
                                                                    <IconClockHour4
                                                                        size={
                                                                            14
                                                                        }
                                                                    />{" "}
                                                                    Menunggu
                                                                </span>
                                                            ) : screening.status ===
                                                              "rejected" ? (
                                                                <span className="inline-flex items-center gap-1.5 text-red-600 dark:text-red-400 text-xs font-bold px-2.5 py-1.5 bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800/50 rounded-lg">
                                                                    <IconMinus
                                                                        size={
                                                                            14
                                                                        }
                                                                    />{" "}
                                                                    Ditolak
                                                                </span>
                                                            ) : (
                                                                <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 text-xs font-bold px-2.5 py-1.5 bg-emerald-100 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800/50 rounded-lg">
                                                                    <IconChecks
                                                                        size={
                                                                            14
                                                                        }
                                                                    />{" "}
                                                                    Divalidasi
                                                                </span>
                                                            )}
                                                        </td>
                                                        <td className="px-6 py-4 text-right">
                                                            <Link
                                                                href={route(
                                                                    "screenings.show",
                                                                    screening.id,
                                                                )}
                                                                className="inline-flex items-center justify-center w-8 h-8 transition-colors bg-slate-100 rounded-xl text-slate-500 group-hover:bg-primary-100 group-hover:text-primary-600 dark:bg-slate-800 dark:group-hover:bg-primary-900/50 dark:group-hover:text-primary-400"
                                                            >
                                                                <IconChevronRight
                                                                    size={18}
                                                                />
                                                            </Link>
                                                        </td>
                                                    </tr>
                                                ),
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>
        </>
    );
};

Dashboard.layout = (page: any) => {
    // Tentukan Header berdasarkan Role
    const userRole =
        page.props.role || (page.props.isAdmin ? "admin" : "doctor");
    let headerText = "Dashboard Utama";

    if (userRole === "admin") headerText = "Dashboard Administrator";
    if (userRole === "patient") headerText = "Portal Rekam Medis";

    return (
        <DashboardLayout user={page.props.auth.user} header={headerText}>
            {page}
        </DashboardLayout>
    );
};

export default Dashboard;
