import React from "react";
import { motion } from "framer-motion";
import {
    IconUpload,
    IconScan,
    IconReportMedical,
    IconCheck,
} from "@tabler/icons-react";

export default function Detection() {
    const steps = [
        {
            title: "Unggah Citra Fundus",
            desc: "Dokter atau tenaga medis mengunggah foto retina pasien ke dalam sistem dengan format standar (JPG/PNG).",
            icon: <IconUpload size={24} />,
        },
        {
            title: "Pemrosesan AI & CLAHE",
            desc: "Sistem secara otomatis meningkatkan kontras gambar dan MobileNetV2 mengekstraksi fitur patologis dalam hitungan milidetik.",
            icon: <IconScan size={24} />,
        },
        {
            title: "Hasil & Explainable AI",
            desc: "Menerima hasil prediksi penyakit beserta Grad-CAM Heatmap untuk memvalidasi area kerusakan pada mata.",
            icon: <IconReportMedical size={24} />,
        },
    ];

    return (
        <section
            id="detection-demo"
            className="py-10 transition-colors duration-300 bg-white dark:bg-slate-900"
        >
            <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto mb-16 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="mb-4 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl"
                    >
                        Bagaimana Sistem{" "}
                        <span className="text-primary-600 dark:text-primary-400">
                            Bekerja?
                        </span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-lg text-slate-600 dark:text-slate-400"
                    >
                        Proses skrining didesain sangat intuitif. Hanya butuh
                        tiga langkah sederhana untuk mendapatkan{" "}
                        <b>second opinion</b> yang akurat dari AI kami.
                    </motion.p>
                </div>

                <div className="grid items-center grid-cols-1 gap-12 lg:grid-cols-2">
                    {/* KOLOM KIRI: Daftar Langkah-langkah */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-8"
                    >
                        <div className="relative pl-8 space-y-10 border-l-2 border-slate-200 dark:border-slate-800">
                            {steps.map((step, index) => (
                                <div key={index} className="relative">
                                    {/* Lingkaran Indikator */}
                                    <div
                                        className="absolute flex items-center justify-center w-10 h-10 transition-colors bg-white border-4 rounded-full -left-13 border-primary-500 dark:bg-slate-900 text-primary-600 dark:text-primary-400"
                                        style={{ left: "-3.25rem" }}
                                    >
                                        {step.icon}
                                    </div>

                                    <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">
                                        {step.title}
                                    </h3>
                                    <p className="leading-relaxed text-slate-600 dark:text-slate-400">
                                        {step.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* KOLOM KANAN: Visualisasi Mockup UI & Scanning Animation */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative"
                    >
                        {/* Box Mockup Dashboard */}
                        <div className="p-4 transition-colors bg-white border shadow-2xl dark:bg-slate-800 rounded-2xl border-slate-200 dark:border-slate-700">
                            {/* Header Mockup */}
                            <div className="flex items-center gap-2 pb-4 mb-4 border-b border-slate-100 dark:border-slate-700">
                                <div className="flex gap-1.5">
                                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                                    <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                                    <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                                </div>
                                <div className="ml-4 text-xs font-medium text-slate-400">
                                    RetinaScan AI - Analysis View
                                </div>
                            </div>

                            {/* Area Gambar Interaktif */}
                            <div className="relative overflow-hidden bg-slate-900 rounded-xl h-72 md:h-80 group">
                                <img
                                    src="/assets/mata_glaukoma.jpg"
                                    alt="Simulasi Pemindaian Retina"
                                    className="object-cover w-full h-full opacity-60"
                                />

                                {/* Animasi Garis Laser Scan */}
                                <motion.div
                                    animate={{ y: [0, 300, 0] }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        ease: "linear",
                                    }}
                                    className="absolute top-0 left-0 z-10 w-full h-1 shadow-[0_0_15px_rgba(59,130,246,0.8)] bg-primary-500"
                                />

                                {/* Grad-CAM Heatmap Simulation (Overlay gradient merah/kuning) */}
                                <motion.div
                                    animate={{ opacity: [0, 0.6, 0] }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                        delay: 1.5,
                                    }}
                                    className="absolute inset-0 z-0 radial-gradient-heatmap"
                                    style={{
                                        background:
                                            "radial-gradient(circle at 70% 40%, rgba(255,0,0,0.8) 0%, rgba(255,255,0,0.5) 30%, rgba(0,0,0,0) 70%)",
                                    }}
                                />

                                {/* Indikator Loading Mockup */}
                                <div className="absolute flex items-center gap-2 px-3 py-1.5 bg-black/70 backdrop-blur-sm rounded-lg bottom-4 left-4 border border-white/10">
                                    <IconScan
                                        className="text-white animate-spin" // text-primary-400
                                        size={16}
                                    />
                                    <span className="text-xs font-medium tracking-wider text-white">
                                        MENGANALISIS...
                                    </span>
                                </div>
                            </div>

                            {/* Hasil Prediksi Mockup */}
                            <div className="flex items-center justify-between p-4 mt-4 rounded-xl bg-slate-50 dark:bg-slate-900/50">
                                <div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">
                                        Prediksi AI
                                    </p>
                                    <p className="flex items-center gap-1 text-lg font-bold text-red-600 dark:text-red-400">
                                        Glaukoma{" "}
                                        <IconCheck
                                            size={18}
                                            className="text-emerald-500"
                                        />
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs text-slate-500 dark:text-slate-400">
                                        Confidence
                                    </p>
                                    <p className="text-lg font-bold text-slate-900 dark:text-white">
                                        98.5%
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
