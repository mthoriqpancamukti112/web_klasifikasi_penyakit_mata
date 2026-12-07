import React from "react";
import { motion } from "framer-motion";
import {
    IconEyeExclamation,
    IconDropletFilled,
    IconRipple,
    IconEyeCheck,
} from "@tabler/icons-react";

export default function Disease() {
    const diseases = [
        {
            title: "Glaukoma",
            desc: "Kerusakan saraf optik akibat tekanan tinggi pada mata. Pendeteksian dini sangat krusial untuk mencegah kebutaan permanen.",
            icon: <IconEyeExclamation size={32} />,
            color: "text-red-600 dark:text-red-400",
            bg: "bg-red-50 dark:bg-red-900/30",
            border: "hover:border-red-500",
        },
        {
            title: "Katarak",
            desc: "Kekeruhan pada lensa mata yang menyebabkan penglihatan kabur seperti melihat melalui kaca yang berembun.",
            icon: <IconRipple size={32} />,
            color: "text-amber-600 dark:text-amber-400",
            bg: "bg-amber-50 dark:bg-amber-900/30",
            border: "hover:border-amber-500",
        },
        {
            title: "Retinopati Diabetik",
            desc: "Komplikasi diabetes yang memengaruhi mata. Disebabkan oleh kerusakan pembuluh darah pada jaringan sensitif cahaya di retina.",
            icon: <IconDropletFilled size={32} />,
            color: "text-purple-600 dark:text-purple-400",
            bg: "bg-purple-50 dark:bg-purple-900/30",
            border: "hover:border-purple-500",
        },
        {
            title: "Mata Normal",
            desc: "Citra fundus sehat tanpa indikasi penyakit klinis mayor. Saraf optik dan pembuluh darah retina dalam kondisi baik.",
            icon: <IconEyeCheck size={32} />,
            color: "text-emerald-600 dark:text-emerald-400",
            bg: "bg-emerald-50 dark:bg-emerald-900/30",
            border: "hover:border-emerald-500",
        },
    ];

    return (
        <section
            id="disease"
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
                        Deteksi Berbagai{" "}
                        <span className="text-primary-600 dark:text-primary-400">
                            Penyakit Mata
                        </span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-lg text-slate-600 dark:text-slate-400"
                    >
                        Sistem kami dilatih untuk mengklasifikasikan 4 kondisi
                        utama pada citra fundus dengan akurasi yang dapat
                        diandalkan.
                    </motion.p>
                </div>

                {/* Content Section (Cards) */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {diseases.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`group relative flex flex-col items-center text-center p-8 transition-all duration-300 bg-white dark:bg-slate-900 border-2 border-transparent shadow-sm rounded-2xl hover:shadow-xl hover:-translate-y-2 ${item.border} dark:border-slate-700`}
                        >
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
