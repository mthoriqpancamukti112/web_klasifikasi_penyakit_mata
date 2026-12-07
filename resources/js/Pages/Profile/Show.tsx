import React from "react";
import { Head, Link } from "@inertiajs/react";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { PageProps } from "@/types";
import {
    IconSettings,
    IconMail,
    IconShieldCheck,
    IconStethoscope,
    IconShieldLock,
} from "@tabler/icons-react";

export default function ShowProfile({ auth }: PageProps) {
    const user = auth.user;
    const isAdmin = user.role === "admin";

    return (
        <DashboardLayout user={user} header="Profil Saya">
            <Head title="Profil Saya" />

            <div className="mx-auto space-y-6 max-w-7xl">
                {/* Bagian Banner & Kartu Profil Utama */}
                <div className="overflow-hidden bg-white border shadow-sm rounded-3xl dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                    {/* Banner Latar Belakang */}
                    <div
                        className={`h-32 sm:h-48 w-full ${isAdmin ? "bg-gradient-to-r from-primary-600 to-primary-800" : "bg-gradient-to-r from-amber-500 to-amber-700"}`}
                    ></div>

                    <div className="px-6 pb-8 sm:px-10">
                        {/* Avatar / Inisial melayang di atas banner */}
                        <div className="relative flex items-end justify-between -mt-16 sm:-mt-20">
                            <div className="flex items-center justify-center text-4xl font-bold text-white border-4 border-white shadow-lg sm:text-6xl rounded-3xl w-28 h-28 sm:w-36 sm:h-36 dark:border-slate-900 bg-slate-800">
                                {user.name.charAt(0).toUpperCase()}
                            </div>

                            <Link
                                href={route("profile.edit")}
                                className="flex items-center gap-2 px-4 py-2 text-sm font-bold transition-colors bg-white border rounded-xl sm:px-5 sm:py-2.5 text-slate-700 border-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-700 shadow-sm"
                            >
                                <IconSettings size={18} />
                                <span className="hidden sm:block">
                                    Pengaturan Akun
                                </span>
                            </Link>
                        </div>

                        {/* Info Nama & Role */}
                        <div className="mt-6 sm:mt-8">
                            <div className="flex items-center gap-3">
                                <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-4xl">
                                    {user.name}
                                </h1>
                                {isAdmin && (
                                    <span
                                        className="flex items-center justify-center p-1 text-blue-600 bg-blue-100 rounded-full dark:bg-blue-900/40 dark:text-blue-400"
                                        title="Terverifikasi sebagai Admin"
                                    >
                                        <IconShieldCheck size={20} />
                                    </span>
                                )}
                            </div>

                            <div className="flex flex-wrap items-center gap-3 mt-3">
                                <span
                                    className={`inline-flex items-center gap-1.5 px-3 py-1 text-sm font-bold rounded-lg ${isAdmin ? "bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400" : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"}`}
                                >
                                    {isAdmin ? (
                                        <IconShieldLock size={16} />
                                    ) : (
                                        <IconStethoscope size={16} />
                                    )}
                                    {isAdmin
                                        ? "Administrator Sistem"
                                        : "Dokter Spesialis"}
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400">
                                    <IconMail size={16} />
                                    {user.email}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Info Tambahan (Opsional, bisa diisi dengan statistik atau info lainnya nanti) */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="p-6 bg-white border shadow-sm rounded-3xl dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                        <h3 className="mb-4 text-sm font-bold tracking-wider uppercase text-slate-500 dark:text-slate-400">
                            Status Akses Sistem
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    Tingkat Izin
                                </p>
                                <p className="font-medium text-slate-900 dark:text-white">
                                    {isAdmin
                                        ? "Akses Penuh (Modifikasi Pengguna & Pasien)"
                                        : "Akses Terbatas (Pasien & Skrining)"}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    Tanggal Bergabung
                                </p>
                                <p className="font-medium text-slate-900 dark:text-white">
                                    {user.created_at
                                        ? new Date(
                                              user.created_at,
                                          ).toLocaleDateString("id-ID", {
                                              day: "numeric",
                                              month: "long",
                                              year: "numeric",
                                          })
                                        : "Tidak tersedia"}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col items-center justify-center p-6 text-center border shadow-sm bg-gradient-to-br from-slate-50 to-slate-100 sm:p-10 rounded-3xl dark:from-slate-800/50 dark:to-slate-900 border-slate-200 dark:border-slate-800">
                        <div className="p-3 mb-4 bg-white shadow-sm rounded-2xl text-primary-600 dark:bg-slate-800 dark:text-primary-400">
                            <IconSettings size={32} />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                            Ingin memperbarui sandi?
                        </h3>
                        <p className="mt-2 mb-6 text-sm text-slate-600 dark:text-slate-400">
                            Anda dapat mengubah nama, alamat email, dan kata
                            sandi Anda melalui halaman Pengaturan Akun.
                        </p>
                        <Link
                            href={route("profile.edit")}
                            className="px-6 py-2.5 text-sm font-bold text-white transition-all bg-slate-900 rounded-xl hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                        >
                            Buka Pengaturan Akun
                        </Link>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
