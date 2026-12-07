import React, { FormEventHandler, useState, useRef, useEffect } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import { motion, AnimatePresence } from "framer-motion";
import DashboardLayout from "@/Layouts/DashboardLayout";
import InputLabel from "@/Components/InputLabel";
import InputError from "@/Components/InputError";
import {
    IconArrowLeft,
    IconCarouselHorizontal,
    IconCheck,
    IconX,
    IconEditCircle,
    IconDeviceFloppy,
    IconLoader2,
    IconStethoscope,
    IconChevronDown,
    IconInfoCircle,
} from "@tabler/icons-react";

interface Patient {
    id: number;
    name: string;
    nik: string;
}

interface Screening {
    id: number;
    ai_prediction: string;
    confidence_score: number | string;
    gradcam_image_base64: string;
    all_probabilities: any;
    doctor_validation: "pending" | "approved" | "rejected" | "corrected";
    corrected_label: string | null;
    doctor_notes: string | null;
    created_at: string;
    patient: Patient;
}

interface Props {
    auth: { user: any };
    screening: Screening;
    originalImageUrl: string;
    userRole: "admin" | "doctor" | "patient"; // Menerima Role dari Controller
    flash: { success?: string; error?: string };
}

export default function ScreeningShow({
    auth,
    screening,
    originalImageUrl,
    userRole,
    flash,
}: Props) {
    const { data, setData, put, processing, errors } = useForm({
        doctor_validation:
            screening.doctor_validation === "pending"
                ? ""
                : screening.doctor_validation,
        corrected_label: screening.corrected_label || "",
        doctor_notes: screening.doctor_notes || "",
    });

    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsDropdownOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        put(route("screenings.validate", screening.id));
    };

    const isPending = screening.doctor_validation === "pending";

    // Mengecek apakah yang melihat halaman ini BUKAN dokter (Artinya Pasien / Admin)
    const isReadOnly = userRole !== "doctor";

    const diseaseOptions = [
        { value: "normal", label: "Mata Normal" },
        { value: "katarak", label: "Katarak" },
        { value: "glaukoma", label: "Glaukoma" },
        { value: "retinopati_diabetik", label: "Retinopati Diabetik" },
    ];

    const selectedDisease = diseaseOptions.find(
        (opt) => opt.value === data.corrected_label,
    );

    return (
        <DashboardLayout
            user={auth.user}
            header={`Detail Skrining - ${screening.patient.name}`}
        >
            <Head title={`Detail Skrining - ${screening.patient.name}`} />

            <div className="mx-auto max-w-7xl">
                {/* --- HEADER --- */}
                <div className="flex flex-col items-start gap-4 mb-8 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <Link
                            href={route("screenings.index")}
                            className="inline-flex items-center gap-2 mb-2 text-sm font-medium transition-colors text-slate-500 hover:text-primary-600 dark:text-slate-400"
                        >
                            <IconArrowLeft size={16} /> Kembali ke Riwayat
                        </Link>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                            {userRole === "patient"
                                ? "Hasil Analisis Mata"
                                : "Evaluasi Klinis Pasien"}
                        </h1>
                        <p className="mt-1 text-slate-600 dark:text-slate-400">
                            Pasien:{" "}
                            <span className="font-semibold text-slate-900 dark:text-slate-200">
                                {screening.patient.name}
                            </span>{" "}
                            (NIK: {screening.patient.nik})
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        {flash.success && (
                            <div className="px-4 py-2 text-sm font-bold border text-emerald-700 bg-emerald-100 rounded-xl dark:bg-emerald-900/50 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800">
                                {flash.success}
                            </div>
                        )}

                        <a
                            href={route("screenings.print", screening.id)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-white transition-all bg-slate-900 dark:bg-slate-700 rounded-xl hover:bg-slate-800 dark:hover:bg-slate-600 shadow-md shadow-slate-200 dark:shadow-none hover:-translate-y-0.5"
                        >
                            <IconDeviceFloppy size={18} />
                            {userRole === "patient"
                                ? "Unduh Hasil"
                                : "Cetak Laporan PDF"}
                        </a>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    {/* =========================================
                        KOLOM KIRI: Komparasi Gambar & Data AI
                        Jika ReadOnly (Pasien/Admin), kolom ini akan mengambil lebar penuh (col-span-3)
                    ========================================= */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`space-y-6 ${isReadOnly ? "lg:col-span-3" : "lg:col-span-2"}`}
                    >
                        {/* Jika Pasien melihat ini dan masih pending, beri peringatan */}
                        {isReadOnly && isPending && (
                            <div className="flex items-start gap-3 p-4 mb-2 text-sm border text-amber-700 bg-amber-50 dark:bg-amber-900/20 dark:text-amber-400 rounded-2xl border-amber-200 dark:border-amber-800/50">
                                <IconInfoCircle
                                    className="shrink-0 mt-0.5"
                                    size={20}
                                />
                                <div>
                                    <strong>Hasil belum divalidasi.</strong>{" "}
                                    Prediksi AI di bawah ini belum ditinjau oleh
                                    dokter Anda dan bukan merupakan diagnosis
                                    medis yang final. Harap tunggu konfirmasi
                                    dokter.
                                </div>
                            </div>
                        )}

                        <div className="p-6 bg-white border shadow-sm rounded-3xl dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                            <h3 className="flex items-center gap-2 mb-4 text-lg font-bold text-slate-900 dark:text-white">
                                <IconCarouselHorizontal className="text-primary-500" />{" "}
                                Hasil Analisis Visual (Grad-CAM)
                            </h3>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                {/* Gambar Asli */}
                                <div className="space-y-2">
                                    <div className="relative overflow-hidden border bg-slate-100 dark:bg-slate-800 rounded-2xl aspect-square border-slate-200 dark:border-slate-700">
                                        <img
                                            src={originalImageUrl}
                                            alt="Citra Asli"
                                            className="object-contain w-full h-full"
                                        />
                                        <span className="absolute px-2 py-1 text-xs font-bold text-white rounded-md top-3 left-3 bg-black/60 backdrop-blur-md">
                                            Citra Asli
                                        </span>
                                    </div>
                                </div>

                                {/* Gambar Heatmap AI */}
                                <div className="space-y-2">
                                    <div className="relative overflow-hidden border bg-slate-900 rounded-2xl aspect-square border-slate-200 dark:border-slate-700">
                                        <img
                                            src={screening.gradcam_image_base64}
                                            alt="Grad-CAM"
                                            className="object-contain w-full h-full"
                                        />
                                        <span className="absolute px-2 py-1 text-xs font-bold text-white rounded-md shadow-lg top-3 left-3 bg-primary-600/80 backdrop-blur-md shadow-primary-500/30">
                                            Grad-CAM AI
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Detail Prediksi */}
                            <div className="flex flex-col items-center justify-between gap-4 p-5 mt-6 border bg-slate-50 dark:bg-slate-800/50 rounded-2xl border-slate-100 dark:border-slate-700/50 sm:flex-row">
                                <div>
                                    <p className="mb-1 text-sm font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400">
                                        Prediksi Sistem AI
                                    </p>
                                    <h4 className="text-2xl font-black capitalize text-slate-900 dark:text-white">
                                        {screening.ai_prediction.replace(
                                            "_",
                                            " ",
                                        )}
                                    </h4>
                                </div>
                                <div className="w-full text-right sm:w-auto">
                                    <p className="mb-1 text-sm font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400">
                                        Tingkat Kepercayaan AI
                                    </p>
                                    <div className="flex items-center justify-end gap-3">
                                        <div className="w-32 h-2.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                            <div
                                                className="h-full rounded-full bg-primary-500"
                                                style={{
                                                    width: `${Number(screening.confidence_score)}%`,
                                                }}
                                            ></div>
                                        </div>
                                        <span className="text-xl font-bold text-primary-600 dark:text-primary-400">
                                            {Number(
                                                screening.confidence_score,
                                            ).toFixed(1)}
                                            %
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* [BARU] Menampilkan Hasil Validasi & Catatan jika ini mode Read-Only */}
                            {isReadOnly && !isPending && (
                                <div className="p-5 mt-4 border bg-emerald-50/50 dark:bg-emerald-900/10 rounded-2xl border-emerald-100 dark:border-emerald-800/30">
                                    <div className="mb-3">
                                        <p className="text-sm font-semibold tracking-wider uppercase text-emerald-600 dark:text-emerald-400">
                                            Kesimpulan Dokter
                                        </p>
                                        <p className="text-lg font-bold capitalize text-slate-900 dark:text-white">
                                            {screening.doctor_validation ===
                                                "approved" &&
                                                "Valid (Sesuai dengan Prediksi AI)"}
                                            {screening.doctor_validation ===
                                                "rejected" &&
                                                "Citra Tidak Valid / Harus Diulang"}
                                            {screening.doctor_validation ===
                                                "corrected" &&
                                                `Dikoreksi Menjadi: ${screening.corrected_label?.replace("_", " ")}`}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="mb-1 text-sm font-semibold tracking-wider uppercase text-emerald-600 dark:text-emerald-400">
                                            Catatan Klinis
                                        </p>
                                        <p className="text-slate-700 dark:text-slate-300">
                                            {screening.doctor_notes || (
                                                <i>
                                                    Tidak ada catatan tambahan
                                                    dari dokter.
                                                </i>
                                            )}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>

                    {/* =========================================
                        KOLOM KANAN: Form Keputusan Dokter
                        Hanya ditampilkan jika BUKAN ReadOnly (Hanya Dokter)
                    ========================================= */}
                    {!isReadOnly && (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="lg:col-span-1"
                        >
                            <form
                                onSubmit={submit}
                                className="flex flex-col h-full p-6 bg-white border shadow-xl rounded-3xl dark:bg-slate-900 border-slate-200 dark:border-slate-800"
                            >
                                <div className="flex items-center gap-3 pb-4 mb-6 border-b border-slate-100 dark:border-slate-800">
                                    <div className="p-2 rounded-lg bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400">
                                        <IconStethoscope size={24} />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                        Validasi Klinis
                                    </h3>
                                </div>

                                {/* Keputusan Dokter */}
                                <div className="mb-6 space-y-3">
                                    <InputLabel
                                        value="Keputusan Dokter terhadap AI"
                                        className="text-sm font-bold dark:text-slate-300"
                                    />

                                    <label
                                        className={`flex items-center p-4 border rounded-xl cursor-pointer transition-colors ${data.doctor_validation === "approved" ? "bg-emerald-50 border-emerald-500 dark:bg-emerald-900/20 dark:border-emerald-500" : "bg-white border-slate-200 dark:bg-slate-800 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"}`}
                                    >
                                        <input
                                            type="radio"
                                            name="validation"
                                            value="approved"
                                            checked={
                                                data.doctor_validation ===
                                                "approved"
                                            }
                                            onChange={(e) =>
                                                setData(
                                                    "doctor_validation",
                                                    e.target.value as any,
                                                )
                                            }
                                            className="w-5 h-5 text-emerald-600 border-slate-300 focus:ring-emerald-500 dark:bg-slate-900"
                                        />
                                        <div className="ml-3">
                                            <span className="flex items-center gap-1 text-sm font-bold text-slate-900 dark:text-white">
                                                <IconCheck
                                                    size={16}
                                                    className="text-emerald-500"
                                                />{" "}
                                                Setuju dengan AI
                                            </span>
                                        </div>
                                    </label>

                                    <label
                                        className={`flex items-center p-4 border rounded-xl cursor-pointer transition-colors ${data.doctor_validation === "corrected" ? "bg-amber-50 border-amber-500 dark:bg-amber-900/20 dark:border-amber-500" : "bg-white border-slate-200 dark:bg-slate-800 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"}`}
                                    >
                                        <input
                                            type="radio"
                                            name="validation"
                                            value="corrected"
                                            checked={
                                                data.doctor_validation ===
                                                "corrected"
                                            }
                                            onChange={(e) =>
                                                setData(
                                                    "doctor_validation",
                                                    e.target.value as any,
                                                )
                                            }
                                            className="w-5 h-5 text-amber-600 border-slate-300 focus:ring-amber-500 dark:bg-slate-900"
                                        />
                                        <div className="ml-3">
                                            <span className="flex items-center gap-1 text-sm font-bold text-slate-900 dark:text-white">
                                                <IconEditCircle
                                                    size={16}
                                                    className="text-amber-500"
                                                />{" "}
                                                Koreksi Hasil AI
                                            </span>
                                        </div>
                                    </label>

                                    <label
                                        className={`flex items-center p-4 border rounded-xl cursor-pointer transition-colors ${data.doctor_validation === "rejected" ? "bg-red-50 border-red-500 dark:bg-red-900/20 dark:border-red-500" : "bg-white border-slate-200 dark:bg-slate-800 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"}`}
                                    >
                                        <input
                                            type="radio"
                                            name="validation"
                                            value="rejected"
                                            checked={
                                                data.doctor_validation ===
                                                "rejected"
                                            }
                                            onChange={(e) =>
                                                setData(
                                                    "doctor_validation",
                                                    e.target.value as any,
                                                )
                                            }
                                            className="w-5 h-5 text-red-600 border-slate-300 focus:ring-red-500 dark:bg-slate-900"
                                        />
                                        <div className="ml-3">
                                            <span className="flex items-center gap-1 text-sm font-bold text-slate-900 dark:text-white">
                                                <IconX
                                                    size={16}
                                                    className="text-red-500"
                                                />{" "}
                                                Gambar Tidak Valid
                                            </span>
                                        </div>
                                    </label>
                                    <InputError
                                        message={errors.doctor_validation}
                                    />
                                </div>

                                {/* --- JIKA DIKOREKSI: TAMPILKAN CUSTOM DROPDOWN --- */}
                                {data.doctor_validation === "corrected" && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        className="mb-6"
                                    >
                                        <InputLabel
                                            value="Diagnosa Sebenarnya"
                                            className="mb-2 font-bold text-amber-700 dark:text-amber-400"
                                        />

                                        {/* Wrapper Dropdown Custom */}
                                        <div
                                            className="relative"
                                            ref={dropdownRef}
                                        >
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setIsDropdownOpen(
                                                        !isDropdownOpen,
                                                    )
                                                }
                                                disabled={processing}
                                                className={`flex items-center justify-between w-full py-3 px-4 text-left transition-colors bg-white border rounded-xl dark:bg-slate-800 sm:text-sm
                                                    ${isDropdownOpen ? "border-amber-500 ring-2 ring-amber-500/20 dark:ring-amber-500/40" : "border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600"}
                                                `}
                                            >
                                                <span
                                                    className={`block truncate ${selectedDisease ? "text-slate-900 dark:text-white font-bold" : "text-slate-500 dark:text-slate-400"}`}
                                                >
                                                    {selectedDisease
                                                        ? selectedDisease.label
                                                        : "-- Pilih Kondisi Sebenarnya --"}
                                                </span>
                                                <IconChevronDown
                                                    className={`w-5 h-5 text-slate-400 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
                                                />
                                            </button>

                                            <AnimatePresence>
                                                {isDropdownOpen && (
                                                    <motion.div
                                                        initial={{
                                                            opacity: 0,
                                                            y: -10,
                                                        }}
                                                        animate={{
                                                            opacity: 1,
                                                            y: 0,
                                                        }}
                                                        exit={{
                                                            opacity: 0,
                                                            y: -10,
                                                        }}
                                                        transition={{
                                                            duration: 0.15,
                                                        }}
                                                        className="absolute z-20 w-full mt-2 overflow-hidden bg-white border shadow-xl dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl"
                                                    >
                                                        <ul className="py-1 overflow-y-auto max-h-60">
                                                            {diseaseOptions.map(
                                                                (opt) => (
                                                                    <li
                                                                        key={
                                                                            opt.value
                                                                        }
                                                                        onClick={() => {
                                                                            setData(
                                                                                "corrected_label",
                                                                                opt.value,
                                                                            );
                                                                            setIsDropdownOpen(
                                                                                false,
                                                                            );
                                                                        }}
                                                                        className={`flex items-center justify-between px-4 py-3 cursor-pointer text-sm transition-colors
                                                                        ${data.corrected_label === opt.value ? "bg-amber-50 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400 font-bold" : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50"}
                                                                    `}
                                                                    >
                                                                        <span>
                                                                            {
                                                                                opt.label
                                                                            }
                                                                        </span>
                                                                        {data.corrected_label ===
                                                                            opt.value && (
                                                                            <IconCheck
                                                                                size={
                                                                                    18
                                                                                }
                                                                                className="text-amber-600 dark:text-amber-400"
                                                                            />
                                                                        )}
                                                                    </li>
                                                                ),
                                                            )}
                                                        </ul>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                        <InputError
                                            message={errors.corrected_label}
                                            className="mt-2"
                                        />
                                    </motion.div>
                                )}

                                {/* Catatan Dokter */}
                                <div className="flex-1 mb-8">
                                    <InputLabel
                                        value="Catatan Klinis (Opsional)"
                                        className="mb-2 font-bold dark:text-slate-300"
                                    />
                                    <textarea
                                        rows={4}
                                        value={data.doctor_notes}
                                        onChange={(e) =>
                                            setData(
                                                "doctor_notes",
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Tambahkan resep, rujukan, atau observasi tambahan..."
                                        className="w-full shadow-sm resize-none border-slate-300 rounded-xl focus:border-primary-500 focus:ring-primary-500 dark:bg-slate-800 dark:border-slate-700 dark:text-white placeholder:text-slate-400"
                                    ></textarea>
                                    <InputError
                                        message={errors.doctor_notes}
                                        className="mt-2"
                                    />
                                </div>

                                {/* Tombol Submit */}
                                <button
                                    type="submit"
                                    disabled={
                                        processing || !data.doctor_validation
                                    }
                                    className="flex items-center justify-center w-full gap-2 px-6 py-4 mt-auto text-sm font-bold text-white transition-all bg-slate-900 dark:bg-primary-600 rounded-xl hover:bg-slate-800 dark:hover:bg-primary-500 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:-translate-y-0.5"
                                >
                                    {processing ? (
                                        <IconLoader2
                                            className="animate-spin"
                                            size={20}
                                        />
                                    ) : (
                                        <IconDeviceFloppy size={20} />
                                    )}
                                    {isPending
                                        ? "Simpan Validasi"
                                        : "Perbarui Validasi"}
                                </button>
                            </form>
                        </motion.div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
}
