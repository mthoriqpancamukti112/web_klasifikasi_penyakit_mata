import React, { useState } from "react";
import { Head, Link } from "@inertiajs/react";
import { motion } from "framer-motion";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { PageProps } from "@/types";
import {
    IconPlus,
    IconSearch,
    IconEyeCheck,
    IconRipple,
    IconDropletFilled,
    IconEyeExclamation,
    IconChevronRight,
    IconClockHour4,
    IconChecks,
    IconInbox,
} from "@tabler/icons-react";

// Tipe Data untuk TypeScript
interface Patient {
    id: number;
    name: string;
    nik: string;
}

interface Screening {
    id: number;
    patient: Patient;
    ai_prediction: string;
    confidence_score: number;
    doctor_validation: string;
    created_at: string;
}

interface Props extends PageProps {
    screenings: Screening[];
    userRole: "admin" | "doctor" | "patient"; // [BARU] Menangkap role dari Backend
}

export default function ScreeningIndex({ auth, screenings, userRole }: Props) {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredScreenings = screenings.filter((s) =>
        s.patient.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    const formatDate = (dateString: string) => {
        const options: Intl.DateTimeFormatOptions = {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        };
        return new Date(dateString).toLocaleDateString("id-ID", options);
    };

    const getPredictionBadge = (prediction: string) => {
        switch (prediction.toLowerCase()) {
            case "normal":
                return {
                    label: "Mata Normal",
                    icon: <IconEyeCheck size={16} />,
                    classes:
                        "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/50",
                };
            case "glaucoma":
            case "glaukoma":
                return {
                    label: "Glaukoma",
                    icon: <IconEyeExclamation size={16} />,
                    classes:
                        "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800/50",
                };
            case "cataract":
            case "katarak":
                return {
                    label: "Katarak",
                    icon: <IconRipple size={16} />,
                    classes:
                        "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200 dark:border-amber-800/50",
                };
            case "diabetic_retinopathy":
                return {
                    label: "Retinopati Diabetik",
                    icon: <IconDropletFilled size={16} />,
                    classes:
                        "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 border-purple-200 dark:border-purple-800/50",
                };
            default:
                return {
                    label: prediction,
                    icon: <IconEyeCheck size={16} />,
                    classes:
                        "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400 border-slate-200 dark:border-slate-700",
                };
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.05 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 10 },
        show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
    };

    return (
        <>
            <Head title="Riwayat Skrining" />

            <div className="mx-auto space-y-6 max-w-7xl">
                {/* Header & Aksi */}
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                            {userRole === "patient"
                                ? "Riwayat Skrining Saya"
                                : "Riwayat Analisis AI"}
                        </h1>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                            {userRole === "patient"
                                ? "Tinjau kembali seluruh hasil pemeriksaan mata Anda."
                                : "Kelola dan tinjau ulang hasil skrining citra fundus pasien Anda."}
                        </p>
                    </div>

                    {/* [UPDATE]: Tombol Skrining Baru hanya muncul jika role adalah doctor */}
                    {userRole === "doctor" && (
                        <Link
                            href={route("screenings.create")}
                            className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white transition-all bg-primary-600 rounded-xl hover:bg-primary-700 shadow-md shadow-primary-200 dark:shadow-none hover:-translate-y-0.5"
                        >
                            <IconPlus size={20} />
                            Skrining Baru
                        </Link>
                    )}
                </div>

                {/* Main Card */}
                <div className="overflow-hidden bg-white border shadow-sm rounded-2xl dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                    {/* [UPDATE]: Sembunyikan Pencarian Pasien jika yang login adalah Pasien (karena mereka hanya melihat datanya sendiri) */}
                    {userRole !== "patient" && (
                        <div className="p-4 border-b sm:p-6 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                            <div className="relative max-w-md">
                                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                                    <IconSearch className="w-5 h-5 text-slate-400" />
                                </div>
                                <input
                                    type="text"
                                    className="block w-full pl-10 pr-4 py-2.5 text-sm border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-primary-500 focus:border-primary-500 transition-colors"
                                    placeholder="Cari nama pasien..."
                                    value={searchTerm}
                                    onChange={(e) =>
                                        setSearchTerm(e.target.value)
                                    }
                                />
                            </div>
                        </div>
                    )}

                    {/* Data Tabel */}
                    <div className="overflow-x-auto">
                        {screenings.length === 0 ? (
                            <div className="flex flex-col items-center justify-center p-12 text-center">
                                <div className="flex items-center justify-center w-20 h-20 mb-6 rounded-full bg-slate-50 dark:bg-slate-800 text-slate-400 dark:text-slate-500">
                                    <IconInbox size={40} stroke={1.5} />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                    Belum Ada Riwayat
                                </h3>
                                <p className="max-w-sm mx-auto mt-2 text-sm text-slate-500 dark:text-slate-400">
                                    {userRole === "patient"
                                        ? "Anda belum memiliki rekam medis di sistem kami."
                                        : "Belum ada skrining AI yang dilakukan. Klik tombol 'Skrining Baru' untuk mulai."}
                                </p>
                            </div>
                        ) : filteredScreenings.length === 0 ? (
                            <div className="p-12 text-center text-slate-500 dark:text-slate-400">
                                Tidak ada data yang cocok dengan pencarian "
                                {searchTerm}"
                            </div>
                        ) : (
                            <table className="w-full text-sm text-left whitespace-nowrap">
                                <thead className="text-xs font-semibold tracking-wider uppercase border-b text-slate-500 bg-slate-50 dark:bg-slate-800/50 dark:text-slate-400 border-slate-200 dark:border-slate-800">
                                    <tr>
                                        {/* [UPDATE]: Jika Pasien, tidak perlu melihat nama mereka sendiri di tabel */}
                                        {userRole !== "patient" && (
                                            <th
                                                scope="col"
                                                className="px-6 py-4"
                                            >
                                                Pasien
                                            </th>
                                        )}
                                        <th scope="col" className="px-6 py-4">
                                            Waktu Skrining
                                        </th>
                                        <th scope="col" className="px-6 py-4">
                                            Hasil Prediksi AI
                                        </th>
                                        <th scope="col" className="px-6 py-4">
                                            Akurasi AI
                                        </th>
                                        <th scope="col" className="px-6 py-4">
                                            Status
                                        </th>
                                        <th
                                            scope="col"
                                            className="px-6 py-4 text-right"
                                        >
                                            Aksi
                                        </th>
                                    </tr>
                                </thead>
                                <motion.tbody
                                    variants={containerVariants}
                                    initial="hidden"
                                    animate="show"
                                    className="divide-y divide-slate-100 dark:divide-slate-800"
                                >
                                    {filteredScreenings.map((screening) => {
                                        const badge = getPredictionBadge(
                                            screening.ai_prediction,
                                        );
                                        return (
                                            <motion.tr
                                                key={screening.id}
                                                variants={itemVariants}
                                                className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50 group"
                                            >
                                                {userRole !== "patient" && (
                                                    <td className="px-6 py-4">
                                                        <div className="font-bold text-slate-900 dark:text-white">
                                                            {
                                                                screening
                                                                    .patient
                                                                    .name
                                                            }
                                                        </div>
                                                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                                            NIK:{" "}
                                                            {
                                                                screening
                                                                    .patient.nik
                                                            }
                                                        </div>
                                                    </td>
                                                )}

                                                <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                                                    {formatDate(
                                                        screening.created_at,
                                                    )}
                                                </td>

                                                <td className="px-6 py-4">
                                                    <span
                                                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold border ${badge.classes}`}
                                                    >
                                                        {badge.icon}
                                                        {badge.label}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-16 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                                                            <div
                                                                className="h-full rounded-full bg-primary-500"
                                                                style={{
                                                                    width: `${Number(screening.confidence_score)}%`,
                                                                }}
                                                            ></div>
                                                        </div>
                                                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                                                            {Number(
                                                                screening.confidence_score,
                                                            ).toFixed(1)}
                                                            %
                                                        </span>
                                                    </div>
                                                </td>

                                                <td className="px-6 py-4">
                                                    {screening.doctor_validation ===
                                                    "pending" ? (
                                                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
                                                            <IconClockHour4
                                                                size={14}
                                                            />{" "}
                                                            Menunggu Validasi
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                                                            <IconChecks
                                                                size={14}
                                                            />{" "}
                                                            Tervalidasi
                                                        </span>
                                                    )}
                                                </td>

                                                <td className="px-6 py-4 text-right">
                                                    <Link
                                                        href={route(
                                                            "screenings.show",
                                                            screening.id,
                                                        )}
                                                        className="inline-flex items-center justify-center w-8 h-8 transition-colors rounded-lg bg-slate-50 text-slate-400 hover:bg-primary-50 hover:text-primary-600 dark:bg-slate-800 dark:hover:bg-primary-900/50 dark:hover:text-primary-400"
                                                    >
                                                        <IconChevronRight
                                                            size={18}
                                                        />
                                                    </Link>
                                                </td>
                                            </motion.tr>
                                        );
                                    })}
                                </motion.tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

// [UPDATE]: Menyesuaikan header pada DashboardLayout
ScreeningIndex.layout = (page: any) => {
    const userRole = page.props.userRole;
    return (
        <DashboardLayout
            user={page.props.auth.user}
            header={
                userRole === "patient"
                    ? "Riwayat Pemeriksaan"
                    : "Daftar Riwayat Skrining"
            }
        >
            {page}
        </DashboardLayout>
    );
};
