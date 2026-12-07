import React, { useState, useRef, useEffect } from "react";
import { Link } from "@inertiajs/react";
import { motion, AnimatePresence } from "framer-motion";
import {
    IconMenu2,
    IconSun,
    IconMoon,
    IconBell,
    IconChevronDown,
    IconSettings,
    IconLogout,
    IconUser,
    IconMaximize,
    IconMinimize,
} from "@tabler/icons-react";
import useDarkMode from "@/Hooks/useDarkMode";

interface NavbarProps {
    user: any;
    setMobileOpen: (open: boolean) => void;
    // [BARU] Menerima Props Collapse dari Layout
    isSidebarCollapsed: boolean;
    setIsSidebarCollapsed: (collapsed: boolean) => void;
}

export default function Navbar({
    user,
    setMobileOpen,
    isSidebarCollapsed,
    setIsSidebarCollapsed,
}: NavbarProps) {
    const [colorTheme, setTheme] = useDarkMode();
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const [isFullscreen, setIsFullscreen] = useState(false);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsProfileOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        const handleFullscreenChange = () =>
            setIsFullscreen(!!document.fullscreenElement);
        document.addEventListener("fullscreenchange", handleFullscreenChange);
        return () =>
            document.removeEventListener(
                "fullscreenchange",
                handleFullscreenChange,
            );
    }, []);

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(() => {});
        } else if (document.exitFullscreen) {
            document.exitFullscreen();
        }
    };

    return (
        <header className="sticky top-0 z-30 flex items-center justify-between h-20 px-4 transition-colors bg-white border-b sm:px-6 lg:px-8 dark:bg-slate-900 border-slate-200 dark:border-slate-800">
            {/* Kiri: Tombol Hamburger & Judul */}
            <div className="flex items-center gap-3">
                {/* Tombol Mobile */}
                <button
                    onClick={() => setMobileOpen(true)}
                    className="p-2 transition-colors rounded-xl text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 lg:hidden"
                >
                    <IconMenu2 size={24} />
                </button>

                {/* [BARU] Tombol Desktop (Collapse) */}
                <button
                    onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                    className="hidden p-2 transition-colors lg:block rounded-xl text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                    <IconMenu2 size={24} />
                </button>

                <h1 className="hidden text-xl font-bold text-slate-800 dark:text-white sm:block lg:ml-2">
                    Ruang Kerja Medis
                </h1>
            </div>

            {/* Kanan: Aksi & Profil */}
            <div className="flex items-center gap-2 sm:gap-4">
                <button
                    onClick={toggleFullscreen}
                    className="p-2.5 transition-colors rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 hidden sm:block"
                    title={isFullscreen ? "Keluar Layar Penuh" : "Layar Penuh"}
                >
                    {isFullscreen ? (
                        <IconMinimize size={20} />
                    ) : (
                        <IconMaximize size={20} />
                    )}
                </button>

                <button className="relative p-2.5 transition-colors rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800">
                    <IconBell size={20} />
                    <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 border-2 border-white dark:border-slate-900 rounded-full"></span>
                </button>

                <button
                    onClick={() => setTheme(colorTheme)}
                    className="p-2.5 transition-colors rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                    {colorTheme === "light" ? (
                        <IconSun size={20} />
                    ) : (
                        <IconMoon size={20} />
                    )}
                </button>

                <div className="w-px h-8 mx-1 bg-slate-200 dark:bg-slate-700"></div>

                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                        className="flex items-center gap-3 p-1 pr-3 transition-all border border-transparent rounded-full hover:bg-slate-50 dark:hover:bg-slate-800 focus:outline-none"
                    >
                        <div className="flex items-center justify-center w-10 h-10 text-sm font-bold text-white rounded-full shadow-md bg-gradient-to-br from-primary-500 to-primary-700">
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="hidden text-left sm:block">
                            <p className="mb-0.5 text-sm font-bold leading-none text-slate-900 dark:text-white">
                                {user.name}
                            </p>
                            <p className="text-xs font-medium leading-none text-slate-500 dark:text-slate-400">
                                {user.role === "admin"
                                    ? "Administrator Sistem"
                                    : user.role === "patient"
                                      ? "Pasien Terdaftar"
                                      : "Dokter Spesialis"}
                            </p>
                        </div>
                        <IconChevronDown
                            size={16}
                            className={`hidden sm:block text-slate-400 transition-transform ${isProfileOpen ? "rotate-180" : ""}`}
                        />
                    </button>

                    <AnimatePresence>
                        {isProfileOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                transition={{ duration: 0.15 }}
                                className="absolute right-0 z-50 w-56 mt-3 overflow-hidden bg-white border shadow-xl rounded-2xl dark:bg-slate-900 border-slate-200 dark:border-slate-800"
                            >
                                <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 sm:hidden">
                                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                                        {user.name}
                                    </p>
                                    <p className="text-xs font-medium text-slate-500">
                                        {user.role === "patient"
                                            ? "Pasien"
                                            : user.email}
                                    </p>
                                </div>
                                <div className="p-2 space-y-1">
                                    <Link
                                        href={route("profile.edit")}
                                        className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-colors rounded-xl text-slate-700 dark:text-slate-300 hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-slate-800 dark:hover:text-white group"
                                    >
                                        <div className="p-1.5 rounded-lg bg-slate-100 text-slate-500 group-hover:bg-primary-100 group-hover:text-primary-600 dark:bg-slate-800 dark:text-slate-400">
                                            <IconUser size={18} />
                                        </div>
                                        Profil
                                    </Link>
                                    <Link
                                        href={route("profile.edit")}
                                        className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-colors rounded-xl text-slate-700 dark:text-slate-300 hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-slate-800 dark:hover:text-white group"
                                    >
                                        <div className="p-1.5 rounded-lg bg-slate-100 text-slate-500 group-hover:bg-primary-100 group-hover:text-primary-600 dark:bg-slate-800 dark:text-slate-400">
                                            <IconSettings size={18} />
                                        </div>
                                        Pengaturan
                                    </Link>
                                </div>
                                <div className="p-2 border-t border-slate-100 dark:border-slate-800">
                                    <Link
                                        href={route("logout")}
                                        method="post"
                                        as="button"
                                        className="flex items-center w-full gap-3 px-3 py-2.5 text-sm font-medium text-red-600 transition-colors rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 group"
                                    >
                                        <div className="p-1.5 rounded-lg bg-red-100/50 text-red-500 group-hover:bg-red-100 group-hover:text-red-600 dark:bg-red-900/30">
                                            <IconLogout size={18} />
                                        </div>
                                        Keluar
                                    </Link>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </header>
    );
}
