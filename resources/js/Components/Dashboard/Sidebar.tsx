import React, { useState, useEffect } from "react";
import { Link } from "@inertiajs/react";
import { motion, AnimatePresence } from "framer-motion";
import {
    IconLayoutDashboard,
    IconUsers,
    IconReportMedical,
    IconUserShield,
    IconX,
    IconChevronDown,
    IconPointFilled,
} from "@tabler/icons-react";

interface SubMenuItem {
    name: string;
    routeName: string;
}

interface MenuItem {
    name: string;
    icon: React.ReactNode;
    routeName?: string;
    subItems?: SubMenuItem[];
}

interface SidebarProps {
    user: any;
    isMobileOpen: boolean;
    setMobileOpen: (open: boolean) => void;
    isSidebarCollapsed: boolean;
    setIsSidebarCollapsed: (collapsed: boolean) => void;
}

export default function Sidebar({
    user,
    isMobileOpen,
    setMobileOpen,
    isSidebarCollapsed,
    setIsSidebarCollapsed,
}: SidebarProps) {
    const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});

    const toggleMenu = (menuName: string) => {
        setOpenMenus((prev) => ({ ...prev, [menuName]: !prev[menuName] }));
    };

    const isRouteActive = (name: string) => {
        try {
            if (name.includes(".index")) {
                const baseRoute = name.replace(".index", ".*");
                return route().current(baseRoute) || route().current(name);
            }
            return route().current(name);
        } catch (error) {
            return false;
        }
    };

    const isSubMenuActive = (subItems: SubMenuItem[]) => {
        return subItems.some((item) => isRouteActive(item.routeName));
    };

    const doctorMenu: MenuItem[] = [
        {
            name: "Dashboard",
            icon: <IconLayoutDashboard size={22} />,
            routeName: "dashboard",
        },
        {
            name: "Data Pasien",
            icon: <IconUsers size={22} />,
            routeName: "patients.index",
        },
        {
            name: "Riwayat Skrining",
            icon: <IconReportMedical size={22} />,
            routeName: "screenings.index",
        },
    ];

    const adminMenu: MenuItem[] = [
        {
            name: "Dashboard Admin",
            icon: <IconLayoutDashboard size={22} />,
            routeName: "dashboard",
        },
        {
            name: "Manajemen Pengguna",
            icon: <IconUserShield size={22} />,
            subItems: [
                { name: "Data Dokter", routeName: "admin.doctors.index" },
                { name: "Data Pasien", routeName: "patients.index" },
            ],
        },
        {
            name: "Semua Skrining",
            icon: <IconReportMedical size={22} />,
            routeName: "screenings.index",
        },
    ];

    const patientMenu: MenuItem[] = [
        {
            name: "Dashboard",
            icon: <IconLayoutDashboard size={22} />,
            routeName: "dashboard",
        },
        {
            name: "Hasil Skrining AI",
            icon: <IconReportMedical size={22} />,
            routeName: "screenings.index",
        },
    ];

    const menuItems =
        user?.role === "admin"
            ? adminMenu
            : user?.role === "patient"
              ? patientMenu
              : doctorMenu;

    useEffect(() => {
        if (user?.role === "admin" && !isSidebarCollapsed) {
            const userManagementMenu = adminMenu.find(
                (m) => m.name === "Manajemen Pengguna",
            );
            if (
                userManagementMenu &&
                userManagementMenu.subItems &&
                isSubMenuActive(userManagementMenu.subItems)
            ) {
                setOpenMenus((prev) => ({
                    ...prev,
                    "Manajemen Pengguna": true,
                }));
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [window.location.pathname, isSidebarCollapsed]);

    const sidebarWidth = isSidebarCollapsed ? "w-20" : "w-72";

    return (
        <>
            <AnimatePresence>
                {isMobileOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm lg:hidden"
                        onClick={() => setMobileOpen(false)}
                    />
                )}
            </AnimatePresence>

            <aside
                className={`
                fixed top-0 left-0 z-50 flex flex-col h-screen ${sidebarWidth} transition-all duration-300 ease-in-out
                bg-slate-900 dark:bg-slate-950 border-r border-slate-800 shadow-2xl lg:shadow-none
                ${isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
            `}
            >
                {/* Header / Logo */}
                <div
                    className={`flex items-center ${isSidebarCollapsed ? "justify-center" : "justify-between"} h-20 px-6 border-b border-slate-800/80 bg-slate-900/50 overflow-hidden`}
                >
                    <Link
                        href="/"
                        className="flex items-center gap-3 whitespace-nowrap"
                    >
                        {/* [UPDATE] Logo dipaksa ukuran w-8 h-8 shrink-0 agar tidak ikut gepeng saat mengecil */}
                        <img
                            src="/assets/logo.png"
                            alt="Logo"
                            className="h-5 rounded-md shadow-md shrink-0"
                        />

                        {/* Teks RetinaScan disembunyikan saat collapsed */}
                        {!isSidebarCollapsed && (
                            <span className="text-xl font-bold tracking-tight text-white transition-opacity duration-300">
                                RetinaScan{" "}
                                <span className="text-primary-500">AI</span>
                            </span>
                        )}
                    </Link>
                    {!isSidebarCollapsed && (
                        <button
                            onClick={() => setMobileOpen(false)}
                            className="p-1.5 text-slate-400 lg:hidden hover:bg-slate-800 hover:text-white rounded-lg shrink-0"
                        >
                            <IconX size={22} />
                        </button>
                    )}
                </div>

                {/* List Menu Navigation */}
                {/* [UPDATE] Jika collapsed, hilangkan overflow-y-auto agar Tooltip bisa meluap keluar batas sidebar */}
                <div
                    className={`flex-1 py-6 space-y-2 ${isSidebarCollapsed ? "px-3 overflow-visible" : "px-4 overflow-y-auto overflow-x-hidden custom-scrollbar"}`}
                >
                    {!isSidebarCollapsed && (
                        <p className="px-2 mb-4 text-xs font-bold tracking-wider uppercase whitespace-nowrap text-slate-500">
                            {user?.role === "admin"
                                ? "Menu Administrator"
                                : user?.role === "patient"
                                  ? "Menu Pasien"
                                  : "Menu Utama"}
                        </p>
                    )}

                    {menuItems.map((item, index) => {
                        const hasSubItems =
                            item.subItems && item.subItems.length > 0;
                        const isParentActive = hasSubItems
                            ? isSubMenuActive(item.subItems!)
                            : item.routeName
                              ? isRouteActive(item.routeName)
                              : false;
                        const isDropdownOpen = openMenus[item.name];

                        return (
                            <div
                                key={index}
                                className="relative flex flex-col gap-1 group"
                            >
                                {hasSubItems ? (
                                    <button
                                        onClick={() => {
                                            if (isSidebarCollapsed)
                                                setIsSidebarCollapsed(false);
                                            toggleMenu(item.name);
                                        }}
                                        className={`
                                            flex items-center ${isSidebarCollapsed ? "justify-center p-3" : "justify-between px-4 py-3"} text-sm font-medium rounded-xl transition-all w-full
                                            ${isParentActive ? "bg-primary-600 text-white shadow-md shadow-primary-900/20" : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"}
                                        `}
                                    >
                                        <div className="flex items-center gap-3">
                                            <span
                                                className={
                                                    isParentActive
                                                        ? "text-white"
                                                        : "text-slate-500"
                                                }
                                            >
                                                {item.icon}
                                            </span>
                                            {!isSidebarCollapsed && (
                                                <span className="whitespace-nowrap">
                                                    {item.name}
                                                </span>
                                            )}
                                        </div>
                                        {!isSidebarCollapsed && (
                                            <IconChevronDown
                                                size={16}
                                                className={`transition-transform duration-300 ${isDropdownOpen ? "rotate-180" : ""} ${isParentActive ? "text-white" : "text-slate-500"}`}
                                            />
                                        )}
                                    </button>
                                ) : (
                                    <Link
                                        href={
                                            item.routeName
                                                ? route(item.routeName)
                                                : "#"
                                        }
                                        className={`
                                            flex items-center ${isSidebarCollapsed ? "justify-center p-3" : "gap-3 px-4 py-3"} text-sm font-medium rounded-xl transition-all
                                            ${isParentActive ? "bg-primary-600 text-white shadow-md shadow-primary-900/20" : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"}
                                        `}
                                    >
                                        <span
                                            className={
                                                isParentActive
                                                    ? "text-white"
                                                    : "text-slate-500"
                                            }
                                        >
                                            {item.icon}
                                        </span>
                                        {!isSidebarCollapsed && (
                                            <span className="whitespace-nowrap">
                                                {item.name}
                                            </span>
                                        )}
                                    </Link>
                                )}

                                {/* TOOLTIP MELAYANG SAAT COLLAPSED */}
                                {isSidebarCollapsed && (
                                    <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 px-3 py-1.5 text-xs font-bold text-white bg-slate-800 border border-slate-700 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-[60] shadow-xl pointer-events-none">
                                        {item.name}
                                        <div className="absolute w-2 h-2 rotate-45 -translate-y-1/2 border-b border-l top-1/2 -left-1 bg-slate-800 border-slate-700"></div>
                                    </div>
                                )}

                                {/* ISI SUB-MENU */}
                                {!isSidebarCollapsed && hasSubItems && (
                                    <AnimatePresence>
                                        {isDropdownOpen && (
                                            <motion.div
                                                initial={{
                                                    height: 0,
                                                    opacity: 0,
                                                }}
                                                animate={{
                                                    height: "auto",
                                                    opacity: 1,
                                                }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="pl-4 mt-2 space-y-1 border-l border-slate-700 ml-[1.6rem]">
                                                    {item.subItems!.map(
                                                        (subItem, subIndex) => {
                                                            const isChildActive =
                                                                isRouteActive(
                                                                    subItem.routeName,
                                                                );
                                                            return (
                                                                <Link
                                                                    key={
                                                                        subIndex
                                                                    }
                                                                    href={route(
                                                                        subItem.routeName,
                                                                    )}
                                                                    className={`flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-xl transition-all ml-2 whitespace-nowrap ${isChildActive ? "text-white bg-slate-800/80" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"}`}
                                                                >
                                                                    <IconPointFilled
                                                                        size={
                                                                            10
                                                                        }
                                                                        className={
                                                                            isChildActive
                                                                                ? "text-primary-500"
                                                                                : "text-slate-600"
                                                                        }
                                                                    />
                                                                    {
                                                                        subItem.name
                                                                    }
                                                                </Link>
                                                            );
                                                        },
                                                    )}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Footer Sidebar (User Info Mini) */}
                <div
                    className={`m-4 border bg-slate-800/50 border-slate-700/50 transition-all ${isSidebarCollapsed ? "p-2 rounded-xl flex justify-center" : "p-3 rounded-2xl"}`}
                >
                    <div
                        className={`relative flex items-center w-full group ${isSidebarCollapsed ? "justify-center" : "gap-2.5"}`}
                    >
                        <div className="flex items-center justify-center w-10 h-10 font-bold text-white shrink-0 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700">
                            {user?.name.charAt(0).toUpperCase()}
                        </div>
                        {!isSidebarCollapsed && (
                            <div className="overflow-hidden">
                                <p className="text-sm font-bold text-white truncate">
                                    {user?.name}
                                </p>
                                <p className="text-xs truncate text-slate-400">
                                    {user?.email}
                                </p>
                            </div>
                        )}

                        {/* Tooltip User Profile (Saat Collapsed) */}
                        {isSidebarCollapsed && (
                            <div className="absolute left-full top-1/2 -translate-y-1/2 ml-5 px-3 py-1.5 text-xs font-bold text-white bg-slate-800 border border-slate-700 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-[60] shadow-xl pointer-events-none">
                                {user?.name}
                                <div className="absolute w-2 h-2 rotate-45 -translate-y-1/2 border-b border-l top-1/2 -left-1 bg-slate-800 border-slate-700"></div>
                            </div>
                        )}
                    </div>
                </div>
            </aside>
        </>
    );
}
