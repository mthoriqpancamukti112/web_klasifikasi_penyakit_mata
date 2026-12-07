import React from "react";
import { motion } from "framer-motion";
import {
    IconCpu,
    IconChartDots,
    IconWand,
    IconArrowDown,
    IconDeviceDesktopAnalytics,
} from "@tabler/icons-react";

export default function Technology() {
    // Data Metrik dari Classification Report Python
    const metrics = [
        {
            label: "Akurasi Keseluruhan (Total Accuracy)",
            value: 95,
            color: "bg-blue-500",
        },
        {
            label: "Retinopati Diabetik (F1-Score)",
            value: 100,
            color: "bg-purple-500",
        },
        { label: "Katarak (F1-Score)", value: 96, color: "bg-amber-500" },
        { label: "Mata Normal (F1-Score)", value: 92, color: "bg-emerald-500" },
        { label: "Glaukoma (F1-Score)", value: 91, color: "bg-red-500" },
    ];

    // Data Flow Arsitektur
    const architecture = [
        {
            title: "Input Citra Fundus",
            desc: "Gambar retina mata mentah dari pasien (Resize 224x224).",
            icon: <IconDeviceDesktopAnalytics size={20} />,
        },
        {
            title: "CLAHE Preprocessing",
            desc: "Peningkatan kontras adaptif untuk memperjelas pembuluh darah.",
            icon: <IconWand size={20} />,
        },
        {
            title: "MobileNetV2 Backbone",
            desc: "Ekstraksi fitur mendalam (Deep Feature Extraction).",
            icon: <IconCpu size={20} />,
        },
        {
            title: "Custom Classifier & Grad-CAM",
            desc: "Dropout 40% & Dense layer memprediksi probabilitas sekaligus memetakan heatmap.",
            icon: <IconChartDots size={20} />,
        },
    ];

    return (
        <section
            id="technology"
            className="py-10 transition-colors duration-300 bg-slate-50 dark:bg-slate-800"
        >
            <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="max-w-3xl mx-auto mb-16 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="mb-4 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl"
                    >
                        Teknologi &{" "}
                        <span className="text-primary-600 dark:text-primary-400">
                            Performa AI
                        </span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-lg text-slate-600 dark:text-slate-400"
                    >
                        Dibangun menggunakan arsitektur <b>Deep Learning</b>{" "}
                        mutakhir, model kami telah dievaluasi secara ketat untuk
                        memastikan hasil diagnosis klinis yang dapat
                        dipertanggungjawabkan.
                    </motion.p>
                </div>

                <div className="grid items-start grid-cols-1 gap-16 lg:grid-cols-2">
                    {/* KOLOM KIRI: Penjelasan & Arsitektur Model */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-8"
                    >
                        <div>
                            <h3 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">
                                Arsitektur Model MobileNetV2
                            </h3>
                            <p className="leading-relaxed text-slate-600 dark:text-slate-400">
                                Sistem ini menggunakan{" "}
                                <strong>MobileNetV2</strong> yang dimodifikasi.
                                Model ini dipilih karena efisiensinya yang
                                tinggi, menjadikannya ideal untuk diproses
                                secara <i>real-time</i> pada platform web tanpa
                                mengorbankan akurasi. Selama fase pelatihan (20
                                Epochs), model mencapai{" "}
                                <strong>
                                    Validation Accuracy terbaik sebesar 94.67%
                                </strong>
                                .
                            </p>
                        </div>

                        {/* Diagram Arsitektur (Vertical Step-by-Step) */}
                        <div className="p-6 transition-colors border shadow-sm bg-white/50 dark:bg-slate-900/50 rounded-2xl border-slate-200 dark:border-slate-700">
                            <h4 className="mb-6 text-sm font-semibold tracking-wide uppercase text-slate-500 dark:text-slate-400">
                                Pipeline Pemrosesan Data
                            </h4>

                            <div className="space-y-2">
                                {architecture.map((step, index) => (
                                    <React.Fragment key={index}>
                                        <div className="flex items-center gap-4 p-4 transition-all duration-300 bg-white border border-transparent dark:bg-slate-800 rounded-xl hover:shadow-md hover:border-primary-200 dark:hover:border-primary-800 group">
                                            <div className="flex items-center justify-center w-10 h-10 transition-colors rounded-lg bg-primary-100 dark:bg-primary-900/50 text-primary-600 dark:text-primary-400 group-hover:bg-primary-600 group-hover:text-white">
                                                {step.icon}
                                            </div>
                                            <div>
                                                <h5 className="font-bold text-slate-900 dark:text-white">
                                                    {step.title}
                                                </h5>
                                                <p className="text-sm text-slate-600 dark:text-slate-400">
                                                    {step.desc}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Panah antar proses (jangan tampilkan di item terakhir) */}
                                        {index < architecture.length - 1 && (
                                            <div className="flex justify-center py-1 text-slate-300 dark:text-slate-600">
                                                <IconArrowDown size={20} />
                                            </div>
                                        )}
                                    </React.Fragment>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* KOLOM KANAN: Progress Bars (Metrik) */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="p-8 transition-colors bg-white border shadow-lg dark:bg-slate-900 rounded-2xl border-slate-100 dark:border-slate-700"
                    >
                        <h3 className="mb-2 text-2xl font-bold text-slate-900 dark:text-white">
                            Metrik Evaluasi Model
                        </h3>
                        <p className="mb-8 text-slate-500 dark:text-slate-400">
                            Hasil pengujian pada data <b>Test</b> berdasarkan{" "}
                            <b>Confusion Matrix</b>.
                        </p>

                        <div className="space-y-6">
                            {metrics.map((metric, index) => (
                                <div key={index} className="group">
                                    <div className="flex justify-between mb-2 text-sm font-medium">
                                        <span className="transition-colors text-slate-700 dark:text-slate-300 group-hover:text-primary-600 dark:group-hover:text-primary-400">
                                            {metric.label}
                                        </span>
                                        <span className="font-bold text-slate-900 dark:text-white">
                                            {metric.value}%
                                        </span>
                                    </div>

                                    {/* Track Bar Background */}
                                    <div className="w-full h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                                        {/* Animated Fill Bar */}
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{
                                                width: `${metric.value}%`,
                                            }}
                                            viewport={{ once: true }}
                                            transition={{
                                                duration: 1.5,
                                                delay: index * 0.2,
                                                ease: "easeOut",
                                            }}
                                            className={`h-full rounded-full ${metric.color} relative overflow-hidden`}
                                        >
                                            {/* Shimmer effect for extra modern feel */}
                                            <div className="absolute top-0 left-0 w-full h-full bg-white/20 animate-pulse"></div>
                                        </motion.div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Statistik Singkat */}
                        <div className="grid grid-cols-2 gap-4 mt-10">
                            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800">
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Total Data Uji
                                </p>
                                <p className="text-2xl font-black text-slate-900 dark:text-white">
                                    844{" "}
                                    <span className="text-base font-normal text-slate-500">
                                        Citra
                                    </span>
                                </p>
                            </div>
                            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800">
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Waktu Training
                                </p>
                                <p className="text-2xl font-black text-slate-900 dark:text-white">
                                    20
                                    <span className="text-base font-normal text-slate-500">
                                        m
                                    </span>{" "}
                                    49
                                    <span className="text-base font-normal text-slate-500">
                                        s
                                    </span>
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
