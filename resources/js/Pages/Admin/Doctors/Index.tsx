import React, { useState } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import { motion, AnimatePresence } from "framer-motion";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { PageProps } from "@/types";
import {
    IconPlus,
    IconSearch,
    IconUser,
    IconTrash,
    IconEdit,
    IconAlertTriangle,
    IconX,
} from "@tabler/icons-react";

interface Doctor {
    id: number;
    name: string;
    email: string;
    created_at?: string;
}

interface Props extends PageProps {
    doctors: Doctor[];
    flash: { success?: string; error?: string };
}

export default function DoctorIndex({ auth, doctors, flash }: Props) {
    const [searchTerm, setSearchTerm] = useState("");
    const { delete: destroy, processing } = useForm();

    // State untuk Modal Hapus
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [doctorToDelete, setDoctorToDelete] = useState<{
        id: number;
        name: string;
    } | null>(null);

    const filteredDoctors = doctors.filter(
        (d) =>
            d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            d.email.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    // Fungsi memicu Modal
    const triggerDelete = (id: number, name: string) => {
        setDoctorToDelete({ id, name });
        setIsDeleteModalOpen(true);
    };

    // Fungsi mengeksekusi penghapusan
    const confirmDelete = () => {
        if (doctorToDelete) {
            destroy(route("admin.doctors.destroy", doctorToDelete.id), {
                onSuccess: () => {
                    setIsDeleteModalOpen(false);
                    setDoctorToDelete(null);
                },
            });
        }
    };

    return (
        <>
            <Head title="Data Dokter" />

            <div className="mx-auto space-y-6 max-w-7xl">
                {/* Header & Button */}
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                            Daftar Dokter Terdaftar
                        </h1>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                            Kelola akun dan hak akses tenaga medis di sistem
                            RetinaScan AI.
                        </p>
                    </div>

                    <Link
                        href={route("admin.doctors.create")}
                        className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white transition-all bg-amber-600 rounded-xl hover:bg-amber-700 shadow-md shadow-amber-200 dark:shadow-none hover:-translate-y-0.5"
                    >
                        <IconPlus size={20} />
                        Tambah Dokter
                    </Link>
                </div>

                {/* Card Table */}
                <div className="overflow-hidden bg-white border shadow-sm rounded-2xl dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                    {/* Search Bar */}
                    <div className="p-4 border-b sm:p-6 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                        <div className="relative max-w-md">
                            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                                <IconSearch className="w-5 h-5 text-slate-400" />
                            </div>
                            <input
                                type="text"
                                className="block w-full py-2.5 pl-10 pr-4 text-sm transition-colors bg-white border-slate-200 dark:border-slate-700 rounded-xl dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-amber-500 focus:border-amber-500"
                                placeholder="Cari Nama atau Email Dokter..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        {doctors.length === 0 ? (
                            <div className="flex flex-col items-center justify-center p-12 text-center">
                                <div className="flex items-center justify-center w-20 h-20 mb-6 rounded-full text-slate-400 bg-slate-50 dark:bg-slate-800">
                                    <IconUser size={40} stroke={1.5} />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                    Belum Ada Akun Dokter
                                </h3>
                                <p className="max-w-sm mt-2 text-sm text-slate-500">
                                    Sistem belum memiliki data tenaga medis.
                                    Klik "Tambah Dokter" untuk membuat akun
                                    baru.
                                </p>
                            </div>
                        ) : filteredDoctors.length === 0 ? (
                            <div className="p-12 text-center text-slate-500">
                                Tidak ada dokter yang cocok dengan pencarian "
                                {searchTerm}"
                            </div>
                        ) : (
                            <table className="w-full text-sm text-left whitespace-nowrap">
                                <thead className="text-xs font-semibold tracking-wider uppercase border-b text-slate-500 bg-slate-50 dark:bg-slate-800/50 dark:text-slate-400 border-slate-200 dark:border-slate-800">
                                    <tr>
                                        <th scope="col" className="px-6 py-4">
                                            Profil Dokter
                                        </th>
                                        <th scope="col" className="px-6 py-4">
                                            Email Akses
                                        </th>
                                        <th
                                            scope="col"
                                            className="px-6 py-4 text-right"
                                        >
                                            Aksi
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {filteredDoctors.map((doctor) => (
                                        <motion.tr
                                            key={doctor.id}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
                                        >
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="p-2 rounded-lg bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400">
                                                        <IconUser size={20} />
                                                    </div>
                                                    <div>
                                                        <div className="font-bold text-slate-900 dark:text-white">
                                                            {doctor.name}
                                                        </div>
                                                        <div className="mt-0.5 text-xs text-slate-500">
                                                            ID Pengguna: #
                                                            {doctor.id}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-slate-700 dark:text-slate-300">
                                                {doctor.email}
                                            </td>
                                            <td className="px-6 py-4 space-x-2 text-right">
                                                <Link
                                                    href={route(
                                                        "admin.doctors.edit",
                                                        doctor.id,
                                                    )}
                                                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-blue-700 bg-blue-100 rounded-lg hover:bg-blue-200 dark:bg-blue-900/30 dark:text-blue-400 transition-colors"
                                                >
                                                    <IconEdit size={16} /> Edit
                                                </Link>
                                                <button
                                                    onClick={() =>
                                                        triggerDelete(
                                                            doctor.id,
                                                            doctor.name,
                                                        )
                                                    }
                                                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-red-700 bg-red-100 rounded-lg hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 transition-colors"
                                                >
                                                    <IconTrash size={16} />{" "}
                                                    Hapus
                                                </button>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>

            {/* --- MODAL KONFIRMASI HAPUS --- */}
            <AnimatePresence>
                {isDeleteModalOpen && (
                    <>
                        {/* Overlay Background Blur */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm"
                            onClick={() =>
                                !processing && setIsDeleteModalOpen(false)
                            }
                        />

                        {/* Modal Box */}
                        <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                                transition={{
                                    type: "spring",
                                    stiffness: 300,
                                    damping: 30,
                                }}
                                className="w-full max-w-md p-6 bg-white border shadow-2xl pointer-events-auto rounded-3xl dark:bg-slate-900 border-slate-200 dark:border-slate-800"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center justify-center w-12 h-12 text-red-600 bg-red-100 rounded-full shrink-0 dark:bg-red-900/30 dark:text-red-400">
                                        <IconAlertTriangle size={24} />
                                    </div>
                                    <button
                                        onClick={() =>
                                            setIsDeleteModalOpen(false)
                                        }
                                        disabled={processing}
                                        className="p-2 transition-colors rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-300 disabled:opacity-50"
                                    >
                                        <IconX size={20} />
                                    </button>
                                </div>

                                <div className="mt-4">
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                        Hapus Akun Dokter?
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                                        Apakah Anda yakin ingin menghapus akun
                                        dokter bernama{" "}
                                        <strong className="text-slate-700 dark:text-slate-200">
                                            {doctorToDelete?.name}
                                        </strong>
                                        ? Tindakan ini{" "}
                                        <strong>tidak dapat dibatalkan</strong>{" "}
                                        dan mungkin akan mempengaruhi data yang
                                        berkaitan dengan dokter tersebut.
                                    </p>
                                </div>

                                <div className="flex flex-col-reverse gap-3 mt-8 sm:flex-row sm:justify-end">
                                    <button
                                        onClick={() =>
                                            setIsDeleteModalOpen(false)
                                        }
                                        disabled={processing}
                                        className="px-5 py-2.5 text-sm font-bold transition-colors bg-white border rounded-xl text-slate-700 hover:bg-slate-50 border-slate-300 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700 disabled:opacity-50"
                                    >
                                        Batal
                                    </button>
                                    <button
                                        onClick={confirmDelete}
                                        disabled={processing}
                                        className="flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold text-white transition-all bg-red-600 rounded-xl hover:bg-red-700 hover:-translate-y-0.5 shadow-md shadow-red-200 dark:shadow-none disabled:opacity-50 disabled:hover:translate-y-0"
                                    >
                                        {processing && (
                                            <div className="w-4 h-4 border-2 border-white rounded-full border-t-transparent animate-spin"></div>
                                        )}
                                        Ya, Hapus Akun
                                    </button>
                                </div>
                            </motion.div>
                        </div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}

DoctorIndex.layout = (page: any) => (
    <DashboardLayout user={page.props.auth.user} header="Manajemen Data Dokter">
        {page}
    </DashboardLayout>
);
