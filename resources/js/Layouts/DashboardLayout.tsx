import React, { useState, useEffect, PropsWithChildren } from "react";
import { Head } from "@inertiajs/react";
import Sidebar from "@/Components/Dashboard/Sidebar";
import Navbar from "@/Components/Dashboard/Navbar";
import Footer from "@/Components/Dashboard/Footer";
import GlobalToast from "@/Components/GlobalToast";

interface DashboardLayoutProps {
    user: any;
    header?: string;
}

export default function DashboardLayout({
    user,
    header,
    children,
}: PropsWithChildren<DashboardLayoutProps>) {
    const [isMobileOpen, setMobileOpen] = useState(false);

    // [BARU] Inisialisasi state dari LocalStorage agar pengaturan tidak hilang saat refresh/pindah halaman
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => {
        if (typeof window !== "undefined") {
            return localStorage.getItem("sidebarCollapsed") === "true";
        }
        return false;
    });

    // [BARU] Simpan ke LocalStorage setiap kali tombol hamburger diklik
    useEffect(() => {
        localStorage.setItem("sidebarCollapsed", isSidebarCollapsed.toString());
    }, [isSidebarCollapsed]);

    return (
        <div className="flex min-h-screen font-sans transition-colors duration-300 bg-slate-50 dark:bg-slate-950">
            {header && <Head title={header} />}
            <GlobalToast />

            {/* 1. SIDEBAR KIRI */}
            <Sidebar
                user={user}
                isMobileOpen={isMobileOpen}
                setMobileOpen={setMobileOpen}
                isSidebarCollapsed={isSidebarCollapsed}
                setIsSidebarCollapsed={setIsSidebarCollapsed}
            />

            {/* 2. AREA KONTEN UTAMA (Kanan) */}
            <div
                className={`flex flex-col flex-1 w-full min-h-screen transition-all duration-300 ease-in-out ${
                    isSidebarCollapsed ? "lg:ml-20" : "lg:ml-72"
                }`}
            >
                <Navbar
                    user={user}
                    setMobileOpen={setMobileOpen}
                    isSidebarCollapsed={isSidebarCollapsed}
                    setIsSidebarCollapsed={setIsSidebarCollapsed}
                />

                <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>

                <Footer />
            </div>
        </div>
    );
}
