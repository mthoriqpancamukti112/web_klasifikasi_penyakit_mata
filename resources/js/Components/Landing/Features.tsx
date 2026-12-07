import React from "react";
import { motion } from "framer-motion";
import { IconEye, IconBolt, IconShieldCheck } from "@tabler/icons-react";

export default function Features() {
    // Array data untuk memudahkan mapping dan animasi sekuensial (berurutan)
    const features = [
        {
            title: "Akurasi Tinggi",
            desc: "Dilatih menggunakan ribuan data citra retina medis untuk memberikan tingkat kepercayaan dan akurasi prediksi yang optimal.",
            icon: <IconEye size={32} />,
            color: "text-primary-600 dark:text-primary-400",
            bg: "bg-primary-50 dark:bg-primary-900/50",
            border: "hover:border-primary-500",
        },
        {
            title: "Analisis Instan",
            desc: "Dapatkan hasil prediksi hanya dalam hitungan detik. Menghemat waktu diagnosis awal bagi tenaga medis maupun pasien.",
            icon: <IconBolt size={32} />,
            color: "text-cyan-600 dark:text-cyan-400",
            bg: "bg-cyan-50 dark:bg-cyan-900/50",
            border: "hover:border-cyan-500",
        },
        {
            title: "Explainable AI",
            desc: "Dilengkapi dengan Grad-CAM Heatmap yang menunjukkan area indikasi penyakit pada gambar, tidak sekadar memberikan tebakan buta.",
            icon: <IconShieldCheck size={32} />,
            color: "text-indigo-600 dark:text-indigo-400",
            bg: "bg-indigo-50 dark:bg-indigo-900/50",
            border: "hover:border-indigo-500",
        },
    ];

    return (
        <section
            id="features"
            // [UPDATE]: Menggunakan primary-600 di Light Mode dan primary-700 di Dark Mode agar tetap biru menyatu dengan gelombang!
            className="py-10 transition-colors duration-300 bg-primary-600 dark:bg-primary-700"
        >
            <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="max-w-3xl mx-auto mb-16 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        // [UPDATE]: Teks diubah jadi putih agar terbaca di atas background biru gelap
                        className="mb-4 text-3xl font-extrabold text-white sm:text-4xl"
                    >
                        Keunggulan{" "}
                        <span className="text-cyan-300 dark:text-cyan-300">
                            Sistem Kami
                        </span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-lg text-primary-100 dark:text-white"
                    >
                        Inovasi teknologi yang dirancang khusus untuk memenuhi
                        standar keandalan dan kecepatan dalam lingkungan medis.
                    </motion.p>
                </div>

                {/* Content Section (Cards) - [STYLE LAMA DIPERTAHANKAN PENUH] */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {features.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`group relative flex flex-col items-center text-center p-8 transition-all duration-300 bg-slate-50 dark:bg-slate-800 border-2 border-transparent shadow-sm rounded-2xl hover:shadow-xl hover:-translate-y-2 ${item.border} dark:border-slate-700`}
                        >
                            {/* Ikon dengan animasi scale dan translate saat card di-hover */}
                            <div
                                className={`flex items-center justify-center w-16 h-16 mb-6 rounded-2xl ${item.bg} ${item.color} transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1 group-hover:shadow-md`}
                            >
                                {item.icon}
                            </div>

                            <h3 className="mb-3 text-xl font-bold transition-colors text-slate-900 dark:text-white">
                                {item.title}
                            </h3>
                            <p className="leading-relaxed transition-colors text-slate-600 dark:text-slate-400">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
