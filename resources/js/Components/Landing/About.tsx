import React from "react";
import { motion } from "framer-motion";
import {
    IconTarget,
    IconStethoscope,
    IconMicroscope,
} from "@tabler/icons-react";

export default function About() {
    return (
        <section
            id="about"
            className="py-10 transition-colors duration-300 bg-white dark:bg-slate-900"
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
                        Tentang{" "}
                        <span className="text-primary-600 dark:text-primary-400">
                            RetinaScan AI
                        </span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-lg text-slate-600 dark:text-slate-400"
                    >
                        Menjembatani teknologi <b>Deep Learning</b> dengan dunia
                        medis untuk memberikan diagnosis awal yang cepat,
                        akurat, dan dapat diandalkan.
                    </motion.p>
                </div>

                {/* Content Section */}
                <div className="grid items-center grid-cols-1 gap-12 lg:grid-cols-2">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative group"
                    >
                        <div className="absolute transition duration-1000 opacity-25 -inset-1 bg-gradient-to-r from-primary-600 to-cyan-500 rounded-2xl blur-lg group-hover:opacity-50 group-hover:duration-200"></div>
                        <img
                            src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000&auto=format&fit=crop"
                            alt="Medical Technology"
                            className="relative object-cover w-full shadow-2xl h-80 rounded-2xl md:h-96"
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6"
                    >
                        <div className="flex gap-4">
                            <div className="flex items-center justify-center w-12 h-12 rounded-lg shrink-0 bg-primary-100 dark:bg-primary-900/50 text-primary-600 dark:text-primary-400">
                                <IconTarget size={24} />
                            </div>
                            <div>
                                <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">
                                    Visi Kami
                                </h3>
                                <p className="text-slate-600 dark:text-slate-400">
                                    Mencegah kebutaan dini melalui kemudahan
                                    akses skrining mata yang didukung oleh
                                    kecerdasan buatan tingkat lanjut.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex items-center justify-center w-12 h-12 rounded-lg shrink-0 bg-cyan-100 dark:bg-cyan-900/50 text-cyan-600 dark:text-cyan-400">
                                <IconMicroscope size={24} />
                            </div>
                            <div>
                                <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">
                                    Teknologi Terkini
                                </h3>
                                <p className="text-slate-600 dark:text-slate-400">
                                    Menggunakan arsitektur MobileNetV2 yang
                                    dioptimalkan dengan teknik CLAHE untuk
                                    memproses citra fundus secara efisien.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
