import React, { useState, useEffect } from "react";
import { Link } from "@inertiajs/react";
import { IconSun, IconMoon, IconMenu2, IconX } from "@tabler/icons-react";
import useDarkMode from "@/Hooks/useDarkMode";

interface NavbarProps {
    auth: { user: any };
    canLogin: boolean;
    canRegister: boolean;
}

export default function Navbar({ auth, canLogin, canRegister }: NavbarProps) {
    const [colorTheme, setTheme] = useDarkMode();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 z-50 w-full transition-all duration-300 ${
                isScrolled
                    ? "bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm"
                    : "bg-transparent border-transparent shadow-none backdrop-blur-none"
            }`}
        >
            <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
                {/* Tinggi navbar dibuat tetap h-20 (80px) agar tidak berubah saat di-scroll */}
                <div className="flex items-center justify-between h-20">
                    {/* Kiri: Logo & Nama Aplikasi */}
                    <div className="flex items-center gap-2">
                        <img
                            src="/assets/logo.png"
                            alt="RetinaScan Logo"
                            // Ukuran logo dibuat tetap h-9
                            className="object-contain w-auto rounded-lg h-9"
                        />
                        <span className="text-xl font-bold tracking-tight md:text-2xl text-slate-900 dark:text-white">
                            RetinaScan{" "}
                            <span className="text-primary-600 dark:text-primary-500">
                                AI
                            </span>
                        </span>
                    </div>

                    {/* Kanan: Dark Mode & Menu */}
                    <div className="flex items-center gap-2 md:gap-4">
                        {/* Tombol Toggle Dark Mode */}
                        <button
                            onClick={() => setTheme(colorTheme)}
                            className={`p-2 transition rounded-full ${
                                isScrolled
                                    ? "text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                                    : "text-slate-600 hover:bg-slate-200/50 dark:text-slate-300 dark:hover:bg-slate-800/50"
                            }`}
                            aria-label="Toggle Dark Mode"
                        >
                            {colorTheme === "light" ? (
                                <IconSun size={22} />
                            ) : (
                                <IconMoon size={22} />
                            )}
                        </button>

                        {/* --- MENU DESKTOP --- */}
                        <div className="hidden md:flex md:items-center md:gap-4">
                            {auth.user ? (
                                <Link
                                    href={route("dashboard")}
                                    className={`font-medium transition ${
                                        isScrolled
                                            ? "text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-500"
                                            : "text-slate-800 dark:text-slate-200 hover:text-primary-600 dark:hover:text-primary-400"
                                    }`}
                                >
                                    Ke Dashboard
                                </Link>
                            ) : (
                                <>
                                    {canLogin && (
                                        <Link
                                            href={route("login")}
                                            className={`px-5 py-2.5 font-medium text-white transition-all rounded-full shadow-sm ${
                                                isScrolled
                                                    ? "bg-primary-600 hover:bg-primary-700"
                                                    : "bg-slate-900 hover:bg-primary-600 dark:bg-primary-600 dark:hover:bg-primary-500 hover:scale-105"
                                            }`}
                                        >
                                            Masuk
                                        </Link>
                                    )}
                                </>
                            )}
                        </div>

                        {/* --- TOMBOL HAMBURGER MOBILE --- */}
                        <button
                            onClick={() =>
                                setIsMobileMenuOpen(!isMobileMenuOpen)
                            }
                            className={`p-2 transition rounded-lg md:hidden ${
                                isScrolled
                                    ? "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                                    : "text-slate-800 hover:bg-slate-200/50 dark:text-slate-200 dark:hover:bg-slate-800/50"
                            }`}
                            aria-label="Toggle Menu"
                        >
                            {isMobileMenuOpen ? (
                                <IconX size={24} />
                            ) : (
                                <IconMenu2 size={24} />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* --- MENU DROPDOWN MOBILE --- */}
            {isMobileMenuOpen && (
                <div className="border-t md:hidden border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md">
                    <div className="px-4 pt-2 pb-4 space-y-2 sm:px-6">
                        {auth.user ? (
                            <Link
                                href={route("dashboard")}
                                className="block px-3 py-3 font-medium transition rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary-600 dark:hover:text-primary-500"
                            >
                                Ke Dashboard
                            </Link>
                        ) : (
                            <>
                                {canLogin && (
                                    <Link
                                        href={route("login")}
                                        className="block px-3 py-3 mt-2 font-medium text-center text-white transition rounded-full bg-primary-600 hover:bg-primary-700"
                                    >
                                        Masuk
                                    </Link>
                                )}
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}
