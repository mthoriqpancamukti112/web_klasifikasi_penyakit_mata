import React, { FormEventHandler } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import DashboardLayout from "@/Layouts/DashboardLayout";
import InputLabel from "@/Components/InputLabel";
import TextInput from "@/Components/TextInput";
import InputError from "@/Components/InputError";
import {
    IconArrowLeft,
    IconDeviceFloppy,
    IconLoader2,
    IconUserPlus,
    IconShieldCheck,
    IconInfoCircle,
} from "@tabler/icons-react";

export default function CreateDoctor({ auth }: any) {
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route("admin.doctors.store"));
    };

    return (
        <>
            <Head title="Tambah Dokter" />

            {/* Kontainer Utama Diperlebar menjadi max-w-7xl */}
            <div className="mx-auto space-y-8 max-w-7xl">
                {/* Header Section */}
                <div className="flex flex-col items-start gap-2">
                    <Link
                        href={route("admin.doctors.index")}
                        className="inline-flex items-center gap-2 text-sm font-bold transition-colors text-slate-500 hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400"
                    >
                        <IconArrowLeft size={16} /> Kembali ke Daftar Dokter
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                            Registrasi Akun Medis
                        </h1>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                            Tambahkan profil dokter baru untuk memberikan hak
                            akses ke dalam sistem RetinaScan AI.
                        </p>
                    </div>
                </div>

                {/* Grid Layout Modern: Kiri (Info), Kanan (Form) */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    {/* Panel Kiri: Informasi & Panduan */}
                    <div className="space-y-6 lg:col-span-4">
                        <div className="p-6 border bg-amber-50 rounded-2xl dark:bg-amber-900/20 border-amber-100 dark:border-amber-800/50">
                            <div className="flex items-center gap-3 mb-4 text-amber-700 dark:text-amber-400">
                                <IconInfoCircle size={24} />
                                <h3 className="text-lg font-bold">
                                    Panduan Registrasi
                                </h3>
                            </div>
                            <ul className="space-y-3 text-sm text-amber-800/80 dark:text-amber-300/80">
                                <li className="flex items-start gap-2">
                                    <span className="font-bold">•</span>
                                    Pastikan nama ditulis lengkap beserta gelar
                                    akademis/medis (contoh: dr. Nama Lengkap,
                                    Sp.M).
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="font-bold">•</span>
                                    Gunakan alamat email resmi atau email aktif
                                    yang bisa diakses oleh dokter bersangkutan.
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="font-bold">•</span>
                                    Kata sandi minimal terdiri dari 8 karakter
                                    demi keamanan data rekam medis pasien.
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Panel Kanan: Form Input */}
                    <div className="lg:col-span-8">
                        <div className="overflow-hidden bg-white border shadow-sm sm:rounded-3xl rounded-2xl dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                            <form
                                onSubmit={submit}
                                className="p-6 space-y-8 sm:p-10"
                            >
                                {/* Section 1: Profil */}
                                <div className="space-y-6">
                                    <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                                        <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400">
                                            <IconUserPlus size={24} />
                                        </div>
                                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                            Informasi Kredensial
                                        </h3>
                                    </div>

                                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                        <div className="sm:col-span-2">
                                            <InputLabel
                                                htmlFor="name"
                                                value="Nama Lengkap & Gelar"
                                                className="font-bold text-slate-700 dark:text-slate-300"
                                            />
                                            <TextInput
                                                id="name"
                                                type="text"
                                                value={data.name}
                                                onChange={(e) =>
                                                    setData(
                                                        "name",
                                                        e.target.value,
                                                    )
                                                }
                                                className="block w-full mt-2 transition-colors bg-slate-50 dark:bg-slate-800 dark:text-white border-slate-200 dark:border-slate-700 rounded-xl focus:border-amber-500 focus:ring-amber-500 placeholder:text-slate-400"
                                                placeholder="Contoh: dr. Andi Setiawan, Sp.M"
                                                required
                                            />
                                            <InputError
                                                message={errors.name}
                                                className="mt-2"
                                            />
                                        </div>

                                        <div className="sm:col-span-2">
                                            <InputLabel
                                                htmlFor="email"
                                                value="Alamat Email Akses"
                                                className="font-bold text-slate-700 dark:text-slate-300"
                                            />
                                            <TextInput
                                                id="email"
                                                type="email"
                                                value={data.email}
                                                onChange={(e) =>
                                                    setData(
                                                        "email",
                                                        e.target.value,
                                                    )
                                                }
                                                className="block w-full mt-2 transition-colors bg-slate-50 dark:bg-slate-800 dark:text-white border-slate-200 dark:border-slate-700 rounded-xl focus:border-amber-500 focus:ring-amber-500 placeholder:text-slate-400"
                                                placeholder="Contoh: andi.setiawan@gmail.com"
                                                required
                                            />
                                            <InputError
                                                message={errors.email}
                                                className="mt-2"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Section 2: Keamanan */}
                                <div className="pt-2 space-y-6">
                                    <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                                        <div className="p-2.5 rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                                            <IconShieldCheck size={24} />
                                        </div>
                                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                            Pengaturan Keamanan
                                        </h3>
                                    </div>

                                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                        <div>
                                            <InputLabel
                                                htmlFor="password"
                                                value="Kata Sandi Awal"
                                                className="font-bold text-slate-700 dark:text-slate-300"
                                            />
                                            <TextInput
                                                id="password"
                                                type="password"
                                                value={data.password}
                                                onChange={(e) =>
                                                    setData(
                                                        "password",
                                                        e.target.value,
                                                    )
                                                }
                                                className="block w-full mt-2 transition-colors bg-slate-50 dark:bg-slate-800 dark:text-white border-slate-200 dark:border-slate-700 rounded-xl focus:border-amber-500 focus:ring-amber-500 placeholder:text-slate-400"
                                                placeholder="Buat kata sandi minimal 8 karakter"
                                                required
                                            />
                                            <InputError
                                                message={errors.password}
                                                className="mt-2"
                                            />
                                        </div>
                                        <div>
                                            <InputLabel
                                                htmlFor="password_confirmation"
                                                value="Konfirmasi Kata Sandi"
                                                className="font-bold text-slate-700 dark:text-slate-300"
                                            />
                                            <TextInput
                                                id="password_confirmation"
                                                type="password"
                                                value={
                                                    data.password_confirmation
                                                }
                                                onChange={(e) =>
                                                    setData(
                                                        "password_confirmation",
                                                        e.target.value,
                                                    )
                                                }
                                                className="block w-full mt-2 transition-colors bg-slate-50 dark:bg-slate-800 dark:text-white border-slate-200 dark:border-slate-700 rounded-xl focus:border-amber-500 focus:ring-amber-500 placeholder:text-slate-400"
                                                placeholder="Ketik ulang kata sandi di atas"
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Submit Button */}
                                <div className="flex items-center justify-end pt-6 mt-8 border-t border-slate-100 dark:border-slate-800">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-bold text-white transition-all bg-amber-600 rounded-xl hover:bg-amber-700 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-amber-200 dark:shadow-none hover:-translate-y-0.5"
                                    >
                                        {processing ? (
                                            <IconLoader2
                                                className="animate-spin"
                                                size={20}
                                            />
                                        ) : (
                                            <IconDeviceFloppy size={20} />
                                        )}
                                        Simpan Dokter Baru
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

CreateDoctor.layout = (page: any) => (
    <DashboardLayout user={page.props.auth.user} header="Tambah Dokter Baru">
        {page}
    </DashboardLayout>
);
