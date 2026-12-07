import React, { useState, useRef, useEffect, FormEventHandler } from "react";
import { Head, Link, useForm, router } from "@inertiajs/react";
import { PageProps } from "@/types";
import { motion, AnimatePresence } from "framer-motion";
import DashboardLayout from "@/Layouts/DashboardLayout";
import InputLabel from "@/Components/InputLabel";
import InputError from "@/Components/InputError";
import axios from "axios";
import {
    IconArrowLeft,
    IconUpload,
    IconBrain,
    IconFile,
    IconX,
    IconLoader2,
    IconAlertCircle,
    IconUserScan,
    IconSearch,
    IconChevronDown,
    IconEyeCheck,
    IconRipple,
    IconEyeExclamation,
    IconDropletFilled,
    IconRefresh,
    IconChartBar,
    IconInfoCircle,
    IconDeviceFloppy,
} from "@tabler/icons-react";

interface Patient {
    id: number;
    name: string;
    nik: string;
}

interface Props extends PageProps {
    patients: Patient[];
}

export default function CreateScreening({ auth, patients }: Props) {
    // --- STATE KONTROL ALUR (STEP) ---
    // step 1 = Upload Gambar & Scan | step 2 = Tampil Hasil & Pilih Pasien
    const [step, setStep] = useState<1 | 2>(1);

    const fileInputRef = useRef<HTMLInputElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const [isDragging, setIsDragging] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [detectMessage, setDetectMessage] = useState("");
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const { data, setData, post, processing, errors, reset, clearErrors } =
        useForm<{
            patient_mode: "existing" | "new";
            patient_id: string;
            nik: string;
            name: string;
            gender: string;
            date_of_birth: string;
            address: string;
            image: File | null;
            error?: string;
            temp_image_path: string;
            ai_prediction: string;
            confidence_score: number | string;
            gradcam_image: string;
            details: any;
        }>({
            patient_mode: "existing",
            patient_id: "",
            nik: "",
            name: "",
            gender: "",
            date_of_birth: "",
            address: "",
            image: null,
            temp_image_path: "",
            ai_prediction: "",
            confidence_score: "",
            gradcam_image: "",
            details: [],
        });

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

    const filteredPatients =
        patients?.filter(
            (patient) =>
                patient.name
                    .toLowerCase()
                    .includes(searchQuery.toLowerCase()) ||
                patient.nik.includes(searchQuery),
        ) || [];

    const selectedPatient = patients?.find(
        (p) => p.id.toString() === data.patient_id,
    );

    // --- LOGIKA DRAG & DROP GAMBAR ---
    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };
    const handleDragLeave = () => setIsDragging(false);
    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        handleFileSelection(e.dataTransfer.files?.[0]);
    };

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        handleFileSelection(e.target.files?.[0]);
    };

    const handleFileSelection = (file?: File) => {
        if (file && file.type.startsWith("image/")) {
            setData("image", file);
            setPreviewUrl(URL.createObjectURL(file));

            // Coba auto-extract nama & nik dari nama file (opsional tapi membantu)
            extractDataFromFilename(file.name);
        }
    };

    const extractDataFromFilename = (filename: string) => {
        const nameWithoutExt = filename.replace(/\.[^/.]+$/, "");
        const nikMatch = nameWithoutExt.match(/\d{16}/);
        let extractedName = nameWithoutExt;

        if (nikMatch) {
            extractedName = extractedName.replace(nikMatch[0], "");
        }

        extractedName = extractedName
            .replace(/[_\-\d]/g, " ")
            .replace(/\s+/g, " ")
            .trim();

        let detectedNik = data.nik;
        let detectedName = data.name;
        let isDetected = false;

        if (nikMatch) {
            detectedNik = nikMatch[0];
            isDetected = true;
        }

        const ignoreWords = [
            "left",
            "right",
            "image",
            "fundus",
            "retina",
            "eye",
        ];
        const isNotIgnoreWord = !ignoreWords.includes(
            extractedName.toLowerCase(),
        );

        if (extractedName && extractedName.length > 2 && isNotIgnoreWord) {
            detectedName = extractedName.replace(/\b\w/g, (l) =>
                l.toUpperCase(),
            );
            isDetected = true;
        }

        if (isDetected) {
            setDetectMessage("Data berhasil diekstrak dari nama file!");
            setTimeout(() => setDetectMessage(""), 4000);

            setData((prev) => ({
                ...prev,
                nik: detectedNik,
                name: detectedName,
            }));
        }
    };

    const removeImage = () => {
        setData("image", null);
        setPreviewUrl(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    // ==========================================
    // ACTION 1: SUBMIT GAMBAR UNTUK ANALISIS AI
    // ==========================================
    const handleAnalyze = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!data.image) {
            setData("error", "Harap masukkan citra mata terlebih dahulu.");
            return;
        }

        clearErrors();
        setData("error", "");
        setIsAnalyzing(true);

        try {
            const formData = new FormData();
            formData.append("image", data.image);

            const aiResponse = await axios.post(
                route("screenings.analyze"),
                formData,
                {
                    headers: { "Content-Type": "multipart/form-data" },
                },
            );

            const aiResult = aiResponse.data;

            // Masukkan hasil AI ke state form
            setData((prev) => ({
                ...prev,
                temp_image_path: aiResult.temp_image_path,
                ai_prediction: aiResult.ai_prediction,
                confidence_score: aiResult.confidence_score,
                gradcam_image: aiResult.gradcam_image,
                details: aiResult.details,
            }));

            // LANJUT KE LANGKAH 2 (Tampil Hasil & Form Pasien)
            setStep(2);
        } catch (error: any) {
            const errorMsg =
                error.response?.data?.error ||
                "Gagal menghubungi AI Engine. Pastikan server AI berjalan.";
            setData("error", errorMsg);
        } finally {
            setIsAnalyzing(false);
        }
    };

    // ==========================================
    // ACTION 2: SIMPAN DATA KE DATABASE
    // ==========================================
    const handleSaveDatabase = (e: React.FormEvent) => {
        e.preventDefault();

        // Validasi simpel sebelum dikirim ke backend
        if (data.patient_mode === "new" && (!data.nik || !data.name)) {
            setData(
                "error",
                "NIK dan Nama Pasien wajib diisi untuk pasien baru.",
            );
            return;
        }
        if (data.patient_mode === "existing" && !data.patient_id) {
            setData("error", "Harap pilih pasien dari daftar.");
            return;
        }

        setData("error", "");
        // Gunakan fungsi post bawaan Inertia useForm
        post(route("screenings.store"));
    };

    const resetToStep1 = () => {
        setStep(1);
        removeImage();
        setData((prev) => ({
            ...prev,
            temp_image_path: "",
            ai_prediction: "",
            confidence_score: "",
            gradcam_image: "",
            details: [],
            error: "",
        }));
    };

    // --- HELPER UNTUK UI ---
    const getPredictionIcon = (prediction: string) => {
        switch (prediction.toLowerCase()) {
            case "normal":
                return <IconEyeCheck size={32} className="text-emerald-500" />;
            case "glaucoma":
            case "glaukoma":
                return (
                    <IconEyeExclamation size={32} className="text-red-500" />
                );
            case "cataract":
            case "katarak":
                return <IconRipple size={32} className="text-amber-500" />;
            case "diabetic_retinopathy":
                return (
                    <IconDropletFilled size={32} className="text-purple-500" />
                );
            default:
                return <IconBrain size={32} className="text-primary-500" />;
        }
    };

    const getOtherProbabilities = () => {
        if (!data.details) return [];
        try {
            const probsObj =
                typeof data.details === "string"
                    ? JSON.parse(data.details)
                    : data.details;
            return Object.entries(probsObj)
                .map(([name, value]) => ({ name, value: Number(value) }))
                .sort((a, b) => b.value - a.value)
                .filter(
                    (prob) =>
                        prob.name.toLowerCase() !==
                        data.ai_prediction.toLowerCase(),
                );
        } catch {
            return [];
        }
    };

    const otherProbabilities = getOtherProbabilities();
    const inputClass =
        "w-full py-2.5 px-4 text-sm bg-white border rounded-xl border-slate-300 dark:bg-slate-800 dark:border-slate-700 dark:text-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors";

    return (
        <>
            <Head title="Skrining Baru" />
            <div className="mx-auto max-w-7xl">
                <div className="flex flex-col items-start gap-4 mb-8 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <Link
                            href={route("screenings.index")}
                            className="inline-flex items-center gap-2 mb-2 text-sm font-medium transition-colors text-slate-500 hover:text-primary-600 dark:text-slate-400"
                        >
                            <IconArrowLeft size={16} /> Kembali ke Riwayat
                        </Link>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                            {step === 1
                                ? "Langkah 1: Pindai Citra Medis"
                                : "Langkah 2: Tinjau & Simpan"}
                        </h1>
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {/* =========================================
                        LANGKAH 1: HANYA FORM UPLOAD GAMBAR
                        ========================================= */}
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="max-w-3xl mx-auto"
                        >
                            <form
                                onSubmit={handleAnalyze}
                                className="p-6 bg-white border shadow-sm sm:p-8 rounded-3xl dark:bg-slate-900 border-slate-200 dark:border-slate-800"
                            >
                                <div className="p-4 mb-6 text-sm text-center border bg-blue-50/50 border-blue-100 rounded-2xl dark:bg-blue-900/10 dark:border-blue-900/30">
                                    <h3 className="font-bold text-blue-800 dark:text-blue-300">
                                        Quick Scan Mode
                                    </h3>
                                    <p className="text-blue-600 dark:text-blue-400">
                                        Silakan unggah citra mata pasien. Sistem
                                        AI akan menganalisis terlebih dahulu
                                        sebelum Anda memutuskan untuk
                                        menyimpannya.
                                    </p>
                                </div>

                                <div className="mb-8">
                                    {!previewUrl ? (
                                        <div
                                            onDragOver={handleDragOver}
                                            onDragLeave={handleDragLeave}
                                            onDrop={handleDrop}
                                            onClick={() =>
                                                fileInputRef.current?.click()
                                            }
                                            className={`relative flex flex-col items-center justify-center w-full p-16 transition-all border-2 border-dashed rounded-3xl cursor-pointer ${isDragging ? "border-primary-500 bg-primary-50" : "border-slate-300 bg-slate-50 dark:bg-slate-800"}`}
                                        >
                                            <input
                                                type="file"
                                                ref={fileInputRef}
                                                onChange={handleFileInput}
                                                accept="image/jpeg, image/png, image/jpg"
                                                className="hidden"
                                            />
                                            <div className="flex flex-col items-center justify-center p-5 mb-4 bg-white rounded-full shadow-md text-slate-400 dark:bg-slate-900">
                                                <IconUpload size={40} />
                                            </div>
                                            <p className="mb-2 text-lg font-bold text-slate-700 dark:text-slate-300">
                                                Klik atau Tarik Gambar ke Sini
                                            </p>
                                            <p className="text-sm text-slate-500">
                                                Mendukung JPEG, JPG, PNG hingga
                                                5MB
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="relative overflow-hidden border shadow-inner rounded-3xl border-slate-200 dark:border-slate-700 bg-slate-900">
                                            <img
                                                src={previewUrl}
                                                alt="Preview"
                                                className={`object-contain w-full h-[400px] transition-opacity ${isAnalyzing ? "opacity-50" : "opacity-100"}`}
                                            />
                                            {!isAnalyzing && (
                                                <button
                                                    type="button"
                                                    onClick={removeImage}
                                                    className="absolute flex items-center justify-center w-12 h-12 text-white transition-transform scale-90 bg-red-500 rounded-full shadow-xl top-4 right-4 hover:bg-red-600 hover:scale-100"
                                                >
                                                    <IconX size={24} />
                                                </button>
                                            )}
                                        </div>
                                    )}
                                </div>

                                {data.error && (
                                    <div className="flex gap-3 p-4 mb-6 text-sm font-medium text-red-700 bg-red-100 rounded-xl">
                                        <IconAlertCircle
                                            size={20}
                                            className="shrink-0"
                                        />
                                        <span>{data.error}</span>
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={isAnalyzing || !data.image}
                                    className="flex items-center justify-center w-full gap-2 px-8 py-5 text-base font-bold text-white transition-all rounded-2xl bg-primary-600 hover:bg-primary-700 disabled:opacity-50"
                                >
                                    {isAnalyzing ? (
                                        <>
                                            <IconLoader2
                                                className="animate-spin"
                                                size={24}
                                            />
                                            Menganalisis Citra AI...
                                        </>
                                    ) : (
                                        <>
                                            <IconBrain size={24} />
                                            Scan AI Sekarang
                                        </>
                                    )}
                                </button>
                            </form>
                        </motion.div>
                    )}

                    {/* =========================================
                        LANGKAH 2: TAMPIL HASIL + ISI DATA PASIEN
                        ========================================= */}
                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="space-y-8"
                        >
                            {/* BAGIAN HASIL AI (Sama seperti sebelumnya) */}
                            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                                <div className="relative overflow-hidden border shadow-xl bg-slate-900 rounded-3xl border-slate-200 dark:border-slate-800">
                                    <img
                                        src={
                                            data.gradcam_image.startsWith(
                                                "data:image",
                                            )
                                                ? data.gradcam_image
                                                : `data:image/jpeg;base64,${data.gradcam_image}`
                                        }
                                        alt="Grad-CAM"
                                        className="object-cover w-full h-full min-h-[300px]"
                                    />
                                    <div className="absolute px-3 py-1.5 text-xs font-bold text-white border rounded-full top-4 right-4 bg-black/60 backdrop-blur-md border-white/10">
                                        Grad-CAM Heatmap
                                    </div>
                                </div>

                                <div className="flex flex-col p-8 bg-white border shadow-xl dark:bg-slate-900 rounded-3xl border-slate-200 dark:border-slate-800">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="p-4 shadow-inner rounded-2xl bg-slate-50 dark:bg-slate-800">
                                            {getPredictionIcon(
                                                data.ai_prediction,
                                            )}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold tracking-wider uppercase text-slate-500 dark:text-slate-400">
                                                Prediksi Tertinggi
                                            </p>
                                            <h2 className="text-3xl font-black capitalize text-slate-900 dark:text-white">
                                                {data.ai_prediction.replace(
                                                    "_",
                                                    " ",
                                                )}
                                            </h2>
                                        </div>
                                    </div>

                                    <div className="mb-6">
                                        <div className="flex justify-between mb-2">
                                            <span className="text-sm font-bold text-slate-700 dark:text-slate-300">
                                                Confidence Score
                                            </span>
                                            <span className="text-sm font-black text-primary-600 dark:text-primary-400">
                                                {Number(
                                                    data.confidence_score,
                                                ).toFixed(2)}
                                                %
                                            </span>
                                        </div>
                                        <div className="w-full h-4 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{
                                                    width: `${Number(data.confidence_score)}%`,
                                                }}
                                                transition={{
                                                    duration: 1.5,
                                                    ease: "easeOut",
                                                }}
                                                className="relative h-full overflow-hidden rounded-full bg-primary-500"
                                            ></motion.div>
                                        </div>
                                    </div>

                                    {otherProbabilities.length > 0 && (
                                        <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                                            <div className="flex items-center gap-2 mb-4 text-slate-500 dark:text-slate-400">
                                                <IconChartBar size={18} />
                                                <h4 className="text-xs font-bold tracking-wider uppercase">
                                                    Probabilitas Lainnya
                                                </h4>
                                            </div>
                                            <div className="space-y-3">
                                                {otherProbabilities.map(
                                                    (prob, idx) => (
                                                        <div
                                                            key={idx}
                                                            className="flex items-center justify-between group"
                                                        >
                                                            <span className="text-sm font-medium capitalize text-slate-600 dark:text-slate-400">
                                                                {prob.name.replace(
                                                                    "_",
                                                                    " ",
                                                                )}
                                                            </span>
                                                            <div className="flex items-center gap-3">
                                                                <div className="w-24 h-2 overflow-hidden rounded-full sm:w-32 bg-slate-100 dark:bg-slate-800">
                                                                    <motion.div
                                                                        initial={{
                                                                            width: 0,
                                                                        }}
                                                                        animate={{
                                                                            width: `${prob.value}%`,
                                                                        }}
                                                                        className="h-full transition-colors rounded-full bg-slate-300 dark:bg-slate-600"
                                                                    ></motion.div>
                                                                </div>
                                                                <span className="w-10 text-xs font-semibold text-right text-slate-500 dark:text-slate-400">
                                                                    {prob.value.toFixed(
                                                                        1,
                                                                    )}
                                                                    %
                                                                </span>
                                                            </div>
                                                        </div>
                                                    ),
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* BAGIAN INPUT DATA PASIEN */}
                            <form
                                onSubmit={handleSaveDatabase}
                                className="p-8 bg-white border shadow-xl rounded-3xl dark:bg-slate-900 border-slate-200 dark:border-slate-800"
                            >
                                <h3 className="pb-4 mb-6 text-xl font-bold border-b text-slate-900 dark:text-white border-slate-100 dark:border-slate-800">
                                    Simpan ke Rekam Medis (Opsional)
                                </h3>

                                <div className="flex p-1 mb-8 rounded-xl bg-slate-100 dark:bg-slate-800 max-w-xl">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setData("patient_mode", "existing")
                                        }
                                        className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${data.patient_mode === "existing" ? "bg-white dark:bg-slate-700 shadow text-primary-600 dark:text-primary-400" : "text-slate-500"}`}
                                    >
                                        Pilih Pasien Terdaftar
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setData("patient_mode", "new")
                                        }
                                        className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${data.patient_mode === "new" ? "bg-white dark:bg-slate-700 shadow text-primary-600 dark:text-primary-400" : "text-slate-500"}`}
                                    >
                                        Input Pasien Baru
                                    </button>
                                </div>

                                {data.patient_mode === "existing" && (
                                    <div
                                        className="mb-8 max-w-xl"
                                        ref={dropdownRef}
                                    >
                                        <InputLabel
                                            value="Cari Pasien"
                                            className="mb-2 font-bold dark:text-slate-300"
                                        />
                                        <div className="relative">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setIsDropdownOpen(
                                                        !isDropdownOpen,
                                                    )
                                                }
                                                className="flex items-center justify-between w-full py-3 pl-10 pr-4 text-left bg-white border border-slate-300 rounded-xl dark:bg-slate-800 dark:border-slate-700"
                                            >
                                                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                                                    <IconUserScan
                                                        className={`w-5 h-5 ${selectedPatient ? "text-primary-500" : "text-slate-400"}`}
                                                    />
                                                </div>
                                                <span
                                                    className={`block truncate ${selectedPatient ? "text-slate-900 dark:text-white font-medium" : "text-slate-500"}`}
                                                >
                                                    {selectedPatient
                                                        ? `${selectedPatient.nik} - ${selectedPatient.name}`
                                                        : "-- Cari Pasien --"}
                                                </span>
                                                <IconChevronDown className="w-5 h-5 text-slate-400" />
                                            </button>
                                            <AnimatePresence>
                                                {isDropdownOpen && (
                                                    <div className="absolute z-20 w-full mt-2 overflow-hidden bg-white border shadow-xl rounded-xl dark:bg-slate-800 border-slate-200 dark:border-slate-700">
                                                        <div className="p-2 border-b border-slate-100 dark:border-slate-700">
                                                            <div className="relative">
                                                                <IconSearch className="absolute w-4 h-4 text-slate-400 left-3 top-2.5" />
                                                                <input
                                                                    type="text"
                                                                    className="w-full py-2 pr-4 text-sm bg-white border rounded-lg pl-9 dark:bg-slate-800 dark:border-slate-700 dark:text-white focus:ring-primary-500"
                                                                    placeholder="Ketik NIK atau Nama..."
                                                                    value={
                                                                        searchQuery
                                                                    }
                                                                    onChange={(
                                                                        e,
                                                                    ) =>
                                                                        setSearchQuery(
                                                                            e
                                                                                .target
                                                                                .value,
                                                                        )
                                                                    }
                                                                    onClick={(
                                                                        e,
                                                                    ) =>
                                                                        e.stopPropagation()
                                                                    }
                                                                    autoFocus
                                                                />
                                                            </div>
                                                        </div>
                                                        <ul className="overflow-y-auto max-h-60">
                                                            {filteredPatients.length >
                                                            0 ? (
                                                                filteredPatients.map(
                                                                    (
                                                                        patient,
                                                                    ) => (
                                                                        <li
                                                                            key={
                                                                                patient.id
                                                                            }
                                                                            onClick={() => {
                                                                                setData(
                                                                                    "patient_id",
                                                                                    patient.id.toString(),
                                                                                );
                                                                                setIsDropdownOpen(
                                                                                    false,
                                                                                );
                                                                                setSearchQuery(
                                                                                    "",
                                                                                );
                                                                            }}
                                                                            className="flex flex-col px-4 py-3 text-sm cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50"
                                                                        >
                                                                            <span className="font-medium text-slate-900 dark:text-white">
                                                                                {
                                                                                    patient.name
                                                                                }
                                                                            </span>
                                                                            <span className="text-xs text-slate-400">
                                                                                NIK:{" "}
                                                                                {
                                                                                    patient.nik
                                                                                }
                                                                            </span>
                                                                        </li>
                                                                    ),
                                                                )
                                                            ) : (
                                                                <li className="px-4 py-8 text-sm text-center text-slate-500">
                                                                    Pasien tidak
                                                                    ditemukan.
                                                                </li>
                                                            )}
                                                        </ul>
                                                    </div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                        <InputError
                                            message={errors.patient_id}
                                            className="mt-2"
                                        />
                                    </div>
                                )}

                                {data.patient_mode === "new" && (
                                    <div className="mb-8 space-y-6">
                                        {detectMessage && (
                                            <div className="flex items-center gap-2 p-3 text-sm font-medium border rounded-lg text-emerald-700 bg-emerald-50 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400">
                                                <IconInfoCircle size={18} />
                                                <span>{detectMessage}</span>
                                            </div>
                                        )}
                                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                                            <div>
                                                <InputLabel
                                                    value="NIK (16 Digit)"
                                                    className="mb-2 font-bold dark:text-slate-300"
                                                />
                                                <input
                                                    type="text"
                                                    maxLength={16}
                                                    className={inputClass}
                                                    placeholder="Contoh: 3201..."
                                                    value={data.nik}
                                                    onChange={(e) =>
                                                        setData(
                                                            "nik",
                                                            e.target.value,
                                                        )
                                                    }
                                                />
                                                <InputError
                                                    message={errors.nik}
                                                    className="mt-2"
                                                />
                                            </div>
                                            <div>
                                                <InputLabel
                                                    value="Nama Lengkap"
                                                    className="mb-2 font-bold dark:text-slate-300"
                                                />
                                                <input
                                                    type="text"
                                                    className={inputClass}
                                                    placeholder="Nama pasien"
                                                    value={data.name}
                                                    onChange={(e) =>
                                                        setData(
                                                            "name",
                                                            e.target.value,
                                                        )
                                                    }
                                                />
                                                <InputError
                                                    message={errors.name}
                                                    className="mt-2"
                                                />
                                            </div>
                                            <div>
                                                <InputLabel
                                                    value="Jenis Kelamin"
                                                    className="mb-2 font-bold dark:text-slate-300"
                                                />
                                                <select
                                                    className={inputClass}
                                                    value={data.gender}
                                                    onChange={(e) =>
                                                        setData(
                                                            "gender",
                                                            e.target.value,
                                                        )
                                                    }
                                                >
                                                    <option value="">
                                                        -- Pilih --
                                                    </option>
                                                    <option value="L">
                                                        Laki-laki
                                                    </option>
                                                    <option value="P">
                                                        Perempuan
                                                    </option>
                                                </select>
                                                <InputError
                                                    message={errors.gender}
                                                    className="mt-2"
                                                />
                                            </div>
                                            <div>
                                                <InputLabel
                                                    value="Tanggal Lahir"
                                                    className="mb-2 font-bold dark:text-slate-300"
                                                />
                                                <input
                                                    type="date"
                                                    className={inputClass}
                                                    value={data.date_of_birth}
                                                    onChange={(e) =>
                                                        setData(
                                                            "date_of_birth",
                                                            e.target.value,
                                                        )
                                                    }
                                                />
                                                <InputError
                                                    message={
                                                        errors.date_of_birth
                                                    }
                                                    className="mt-2"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {data.error && (
                                    <div className="flex gap-3 p-4 mb-6 text-sm font-medium text-red-700 bg-red-100 rounded-xl">
                                        <IconAlertCircle
                                            size={20}
                                            className="shrink-0"
                                        />
                                        <span>{data.error}</span>
                                    </div>
                                )}

                                <div className="flex flex-col-reverse justify-end gap-4 pt-4 border-t sm:flex-row border-slate-100 dark:border-slate-800">
                                    <button
                                        type="button"
                                        onClick={resetToStep1}
                                        className="px-6 py-4 text-sm font-bold transition-all text-slate-600 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 rounded-xl"
                                    >
                                        Batal / Scan Ulang
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="flex items-center justify-center gap-2 px-8 py-4 text-sm font-bold text-white transition-all rounded-xl bg-primary-600 hover:bg-primary-700 disabled:opacity-50"
                                    >
                                        {processing ? (
                                            <IconLoader2
                                                className="animate-spin"
                                                size={20}
                                            />
                                        ) : (
                                            <IconDeviceFloppy size={20} />
                                        )}
                                        Simpan ke Database
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </>
    );
}

CreateScreening.layout = (page: any) => (
    <DashboardLayout user={page.props.auth.user} header="Skrining AI Baru">
        {page}
    </DashboardLayout>
);
