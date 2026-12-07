import { Head, Link } from "@inertiajs/react";
import { PageProps } from "@/types";
import {
    IconArrowRight,
    IconScanEye,
    IconEye,
    IconActivity,
    IconMicroscope,
    IconStethoscope,
    IconHeartbeat,
    IconZoomInArea,
    IconChartLine,
} from "@tabler/icons-react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

import LandingLayout from "@/Layouts/LandingLayout";
import Features from "@/Components/Landing/Features";
import About from "@/Components/Landing/About";
import Disease from "@/Components/Landing/Disease";
import Technology from "@/Components/Landing/Technology";
import Detection from "@/Components/Landing/Detection";

export default function Home({
    auth,
    canLogin,
    canRegister,
}: PageProps<{ canLogin: boolean; canRegister: boolean }>) {
    return (
        <LandingLayout
            auth={auth}
            canLogin={canLogin}
            canRegister={canRegister}
        >
            <Head title="RetinaScan AI - Deteksi Dini Penyakit Mata" />

            <style>{`
                @keyframes floatUp {
                    0% { transform: translateY(150px) scale(0.5); opacity: 0; }
                    15% { opacity: 1; }
                    85% { opacity: 1; }
                    100% { transform: translateY(-80vh) scale(1.1); opacity: 0; }
                }
                .floating-icon { position: absolute; bottom: -100px; opacity: 0; animation: floatUp infinite linear; animation-fill-mode: backwards; }
                .float-1 { left: 5%; animation-duration: 8s; animation-delay: 0s; }
                .float-2 { left: 15%; animation-duration: 12s; animation-delay: 2s; }
                .float-3 { left: 10%; animation-duration: 10s; animation-delay: 5s; }
                .float-4 { left: 22%; animation-duration: 14s; animation-delay: 1s; }
                .float-5 { right: 5%; animation-duration: 9s; animation-delay: 1s; }
                .float-6 { right: 15%; animation-duration: 11s; animation-delay: 3s; }
                .float-7 { right: 10%; animation-duration: 13s; animation-delay: 6s; }
                .float-8 { right: 22%; animation-duration: 15s; animation-delay: 2s; }

                .wave-parallax > use { animation: move-forever 25s cubic-bezier(.55,.5,.45,.5) infinite; }
                .wave-parallax > use:nth-child(1) { animation-delay: -2s; animation-duration: 7s; }
                .wave-parallax > use:nth-child(2) { animation-delay: -3s; animation-duration: 10s; }
                .wave-parallax > use:nth-child(3) { animation-delay: -4s; animation-duration: 13s; }
                .wave-parallax > use:nth-child(4) { animation-delay: -5s; animation-duration: 20s; }
                @keyframes move-forever { 0% { transform: translate3d(-90px,0,0); } 100% { transform: translate3d(85px,0,0); } }

                html { scroll-behavior: smooth; }
            `}</style>

            {/* --- HERO SECTION --- */}
            <section className="relative flex flex-col justify-center min-h-screen pt-32 pb-20 -mt-20 overflow-hidden transition-colors duration-300 lg:pt-40 bg-slate-50 dark:bg-slate-950">
                {/* Background Grid Pattern */}
                <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808015_1px,transparent_1px),linear-gradient(to_bottom,#80808015_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:32px_32px]"></div>

                {/* Glowing Background Blur */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-500/20 dark:bg-primary-600/20 rounded-full blur-[100px] opacity-70 pointer-events-none z-0"></div>

                {/* Floating Icons */}
                <div className="absolute inset-0 z-0 hidden overflow-hidden pointer-events-none md:block">
                    <div className="flex items-center justify-center w-16 h-16 text-white border shadow-xl floating-icon float-1 bg-gradient-to-br from-primary-500 to-cyan-500 backdrop-blur-md border-white/20 dark:border-white/10 rounded-2xl shadow-primary-500/20 dark:shadow-primary-900/40">
                        <IconEye className="w-8 h-8 drop-shadow-sm" />
                    </div>
                    <div className="flex items-center justify-center w-12 h-12 text-white border shadow-xl floating-icon float-2 bg-gradient-to-br from-indigo-400 to-primary-500 backdrop-blur-md border-white/20 dark:border-white/10 rounded-xl shadow-indigo-500/20 dark:shadow-indigo-900/40">
                        <IconScanEye className="w-6 h-6 drop-shadow-sm" />
                    </div>
                    <div className="floating-icon float-3 flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 backdrop-blur-md border border-white/20 dark:border-white/10 rounded-[1.25rem] shadow-xl shadow-blue-500/20 dark:shadow-blue-900/40 text-white">
                        <IconMicroscope className="w-10 h-10 drop-shadow-sm" />
                    </div>
                    <div className="flex items-center justify-center w-10 h-10 text-white border shadow-xl floating-icon float-4 bg-gradient-to-br from-emerald-400 to-teal-500 backdrop-blur-md border-white/20 dark:border-white/10 rounded-xl shadow-emerald-500/20 dark:shadow-emerald-900/40">
                        <IconActivity className="w-5 h-5 drop-shadow-sm" />
                    </div>
                    <div className="flex items-center justify-center w-16 h-16 text-white border shadow-xl floating-icon float-5 bg-gradient-to-br from-sky-400 to-primary-500 backdrop-blur-md border-white/20 dark:border-white/10 rounded-2xl shadow-sky-500/20 dark:shadow-sky-900/40">
                        <IconZoomInArea className="w-8 h-8 drop-shadow-sm" />
                    </div>
                    <div className="flex items-center justify-center text-white border shadow-xl floating-icon float-6 w-14 h-14 bg-gradient-to-br from-primary-500 to-blue-600 backdrop-blur-md border-white/20 dark:border-white/10 rounded-2xl shadow-primary-500/20 dark:shadow-primary-900/40">
                        <IconChartLine className="w-7 h-7 drop-shadow-sm" />
                    </div>
                    <div className="flex items-center justify-center w-16 h-16 text-white border shadow-xl floating-icon float-7 bg-gradient-to-br from-teal-500 to-cyan-500 backdrop-blur-md border-white/20 dark:border-white/10 rounded-2xl shadow-teal-500/20 dark:shadow-teal-900/40">
                        <IconStethoscope className="w-8 h-8 drop-shadow-sm" />
                    </div>
                    <div className="flex items-center justify-center w-12 h-12 text-white border shadow-xl floating-icon float-8 bg-gradient-to-br from-rose-400 to-pink-500 backdrop-blur-md border-white/20 dark:border-white/10 rounded-xl shadow-rose-500/20 dark:shadow-rose-900/40">
                        <IconHeartbeat className="w-6 h-6 drop-shadow-sm" />
                    </div>
                </div>

                <div className="container relative z-10 px-4 mx-auto mb-20 text-center sm:px-6 lg:px-8 max-w-7xl md:mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 px-4 py-2 mb-8 -mt-10 text-sm font-semibold border rounded-full shadow-sm sm:-mt-13 sm:mb-10 text-primary-700 bg-primary-50 border-primary-100 dark:bg-primary-700/40 dark:border-primary-500/50 dark:text-white backdrop-blur-sm"
                    >
                        <span className="relative flex w-2 h-2 mr-1">
                            <span className="absolute inline-flex w-full h-full rounded-full opacity-75 bg-primary-500 animate-ping"></span>
                            <span className="relative inline-flex w-2 h-2 rounded-full bg-primary-600 dark:bg-primary-500"></span>
                        </span>
                        <span>Didukung oleh MobileNetV2 & Grad-CAM</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="mx-auto mb-6 text-5xl font-extrabold leading-tight tracking-tight max-w-7xl md:text-6xl lg:text-7xl text-slate-900 dark:text-white"
                    >
                        Deteksi Dini Penyakit Mata{" "}
                        <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-cyan-500 dark:from-primary-500 dark:to-cyan-400">
                            Berbasis{" "}
                            <TypeAnimation
                                sequence={[
                                    // Teks yang diketik, lalu waktu jeda dalam milidetik (2000 = 2 detik)
                                    "Kecerdasan Buatan",
                                    2000,
                                    "Machine Learning",
                                    2000,
                                    "Deep Learning",
                                    2000,
                                    "MobileNetV2",
                                    2000,
                                ]}
                                wrapper="span"
                                speed={50} // Kecepatan mengetik
                                deletionSpeed={60} // Kecepatan menghapus teks
                                repeat={Infinity} // Looping terus menerus
                            />
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="max-w-2xl mx-auto mb-10 text-lg leading-relaxed text-slate-600 dark:text-slate-300 md:text-xl"
                    >
                        Platform skrining otomatis untuk menganalisis citra
                        fundus retina. Mampu mendeteksi Glaukoma, Katarak, dan
                        Retinopati Diabetik secara <i>real-time</i> dengan
                        akurasi tinggi.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.45 }}
                        className="flex flex-col items-center justify-center gap-4 sm:flex-row"
                    >
                        {auth?.user ? (
                            <Link
                                href={route("dashboard")}
                                className="flex items-center justify-center w-full gap-2 px-8 text-lg font-bold text-white transition-all rounded-full shadow-lg h-14 bg-slate-900 dark:bg-primary-600 shadow-slate-900/25 dark:shadow-primary-900/25 hover:shadow-xl hover:-translate-y-1 sm:w-auto"
                            >
                                Masuk ke Ruang Kerja{" "}
                                <IconArrowRight className="w-5 h-5" />
                            </Link>
                        ) : (
                            <Link
                                href={route("login")}
                                className="flex items-center justify-center w-full gap-2 px-8 text-lg font-bold text-white transition-all rounded-full shadow-lg h-14 bg-slate-900 dark:bg-primary-600 shadow-slate-900/25 dark:shadow-primary-900/25 hover:shadow-xl hover:-translate-y-1 sm:w-auto"
                            >
                                Mulai Skrining Sekarang{" "}
                                <IconArrowRight className="w-5 h-5" />
                            </Link>
                        )}
                    </motion.div>
                </div>

                <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pointer-events-none z-10 translate-y-[1px]">
                    <svg
                        className="relative block w-full h-20 md:h-28 min-h-[60px] max-h-[140px]"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 24 150 28"
                        preserveAspectRatio="none"
                    >
                        <defs>
                            <path
                                id="gentle-wave"
                                d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
                            />
                        </defs>
                        <g className="wave-parallax">
                            {/* Layer 1 - Opacity 20% */}
                            <use
                                href="#gentle-wave"
                                x="48"
                                y="0"
                                fill="var(--color-primary-500)"
                                fillOpacity="0.2"
                            />
                            {/* Layer 2 - Opacity 40% */}
                            <use
                                href="#gentle-wave"
                                x="48"
                                y="3"
                                fill="var(--color-primary-500)"
                                fillOpacity="0.4"
                            />
                            {/* Layer 3 - Opacity 70% */}
                            <use
                                href="#gentle-wave"
                                x="48"
                                y="5"
                                fill="var(--color-primary-600)"
                                fillOpacity="0.7"
                            />
                            {/* Layer 4 - Base solid penutup (Putih/Gelap menyesuaikan section bawah) */}
                            <use
                                href="#gentle-wave"
                                x="48"
                                y="7"
                                className="fill-primary-600 dark:fill-primary-700"
                            />
                        </g>
                    </svg>
                </div>
            </section>

            <Features />
            <Detection />
            <About />
            <Technology />
            <Disease />
        </LandingLayout>
    );
}
