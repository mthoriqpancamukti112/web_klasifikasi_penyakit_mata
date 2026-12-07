import React, { useState } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import { motion, AnimatePresence } from "framer-motion";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { PageProps } from "@/types";
import {
    IconPlus,
    IconSearch,
    IconUsers,
    IconTrash,
    IconScanEye,
    IconAlertTriangle,
    IconX,
} from "@tabler/icons-react";

interface Patient {
    id: number;
    nik: string;
    name: string;
    gender: string;
    age: number;
    address: string;
    created_at: string;
}

interface Props extends PageProps {
    patients: Patient[];
}

export default function PatientIndex({ auth, patients }: Props) {
    const [searchTerm, setSearchTerm] = useState("");
    const { delete: destroy, processing } = useForm();

    // State untuk Modal Hapus
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [patientToDelete, setPatientToDelete] = useState<{
        id: number;
        name: string;
    } | null>(null);

    const filteredPatients = patients.filter(
        (p) =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.nik.includes(searchTerm),
    );

    // Fungsi memicu Modal
    const triggerDelete = (id: number, name: string) => {
        setPatientToDelete({ id, name });
        setIsDeleteModalOpen(true);
    };

    // Fungsi mengeksekusi penghapusan
    const confirmDelete = () => {
        if (patientToDelete) {
            destroy(route("patients.destroy", patientToDelete.id), {
                onSuccess: () => {
                    setIsDeleteModalOpen(false);
                    setPatientToDelete(null);
                },
            });
        }
    };

    return (
        <>
            <Head title="Data Pasien" />

            <div className="mx-auto space-y-6 max-w-7xl">
                {/* Header & Button */}
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                            Daftar Pasien Terdaftar
                        </h1>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                            Kelola data demografi pasien yang berada di bawah
                            pengawasan Anda.
                        </p>
                    </div>

                    <Link
                        href={route("patients.create")}
                        className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white transition-all bg-primary-600 rounded-xl hover:bg-primary-700 shadow-md shadow-primary-200 dark:shadow-none hover:-translate-y-0.5"
                    >
                        <IconPlus size={20} />
                        Tambah Pasien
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
                                className="block w-full pl-10 pr-4 py-2.5 text-sm border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-primary-500 focus:border-primary-500 transition-colors"
                                placeholder="Cari NIK atau Nama Pasien..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        {patients.length === 0 ? (
                            <div className="flex flex-col items-center justify-center p-12 text-center">
                                <div className="flex items-center justify-center w-20 h-20 mb-6 rounded-full bg-slate-50 dark:bg-slate-800 text-slate-400">
                                    <IconUsers size={40} stroke={1.5} />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                    Belum Ada Pasien
                                </h3>
                                <p className="max-w-sm mt-2 text-sm text-slate-500">
                                    Anda belum mendaftarkan pasien. Klik "Tambah
                                    Pasien" untuk memulai.
                                </p>
                            </div>
                        ) : filteredPatients.length === 0 ? (
                            <div className="p-12 text-center text-slate-500">
                                Tidak ada pasien yang cocok dengan pencarian "
                                {searchTerm}"
                            </div>
                        ) : (
                            <table className="w-full text-sm text-left whitespace-nowrap">
                                <thead className="text-xs font-semibold tracking-wider uppercase border-b text-slate-500 bg-slate-50 dark:bg-slate-800/50 dark:text-slate-400 border-slate-200 dark:border-slate-800">
                                    <tr>
                                        <th scope="col" className="px-6 py-4">
                                            Data Pasien
                                        </th>
                                        <th scope="col" className="px-6 py-4">
                                            Jenis Kelamin
                                        </th>
                                        <th scope="col" className="px-6 py-4">
                                            Usia
                                        </th>
                                        <th scope="col" className="px-6 py-4">
                                            Tanggal Daftar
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
                                    {filteredPatients.map((patient) => (
                                        <motion.tr
                                            key={patient.id}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
                                        >
                                            <td className="px-6 py-4">
                                                <div className="font-bold text-slate-900 dark:text-white">
                                                    {patient.name}
                                                </div>
                                                <div className="text-xs text-slate-500 mt-0.5">
                                                    NIK: {patient.nik}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-slate-700 dark:text-slate-300">
                                                {patient.gender}
                                            </td>
                                            <td className="px-6 py-4 text-slate-700 dark:text-slate-300">
                                                {patient.age} Tahun
                                            </td>
                                            <td className="px-6 py-4 text-slate-700 dark:text-slate-300">
                                                {patient.created_at}
                                            </td>
                                            <td className="px-6 py-4 space-x-2 text-right">
                                                <Link
                                                    href={route(
                                                        "screenings.create",
                                                    )}
                                                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-primary-700 bg-primary-100 rounded-lg hover:bg-primary-200 dark:bg-primary-900/30 dark:text-primary-400 transition-colors"
                                                >
                                                    <IconScanEye size={16} />{" "}
                                                    Skrining AI
                                                </Link>
                                                <button
                                                    onClick={() =>
                                                        triggerDelete(
                                                            patient.id,
                                                            patient.name,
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
                                    <div className="flex items-center justify-center w-12 h-12 text-red-600 bg-red-100 rounded-full dark:bg-red-900/30 dark:text-red-400 shrink-0">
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
                                        Hapus Data Pasien?
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                                        Apakah Anda yakin ingin menghapus pasien
                                        bernama{" "}
                                        <strong className="text-slate-700 dark:text-slate-200">
                                            {patientToDelete?.name}
                                        </strong>
                                        ? Tindakan ini{" "}
                                        <strong>tidak dapat dibatalkan</strong>{" "}
                                        dan akan menghapus seluruh riwayat
                                        skrining AI pasien terkait secara
                                        permanen.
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
                                        Ya, Hapus Pasien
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

PatientIndex.layout = (page: any) => (
    <DashboardLayout user={page.props.auth.user} header="Manajemen Data Pasien">
        {page}
    </DashboardLayout>
);
