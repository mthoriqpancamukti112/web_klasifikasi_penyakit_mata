import React, { FormEventHandler } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { PageProps } from "@/types";
import InputLabel from "@/Components/InputLabel";
import TextInput from "@/Components/TextInput";
import InputError from "@/Components/InputError";
import {
    IconArrowLeft,
    IconDeviceFloppy,
    IconLoader2,
    IconUserEdit,
    IconShieldLock,
} from "@tabler/icons-react";

interface DoctorData {
    id: number;
    name: string;
    email: string;
}

interface EditProps extends PageProps {
    doctor: DoctorData;
}

export default function EditDoctor({ auth, doctor }: EditProps) {
    // Inisialisasi state dengan data dokter yang sudah ada
    const { data, setData, patch, processing, errors } = useForm({
        name: doctor.name,
        email: doctor.email,
        password: "", // Dikosongkan secara default
        password_confirmation: "",
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        // Menggunakan method PATCH ke route dokter
        patch(route("admin.doctors.update", doctor.id));
    };

    return (
        <>
            <Head title={`Edit ${doctor.name}`} />

            <div className="mx-auto space-y-6 max-w-7xl">
                {/* Header & Back Button */}
                <div className="flex flex-col items-start gap-2">
                    <Link
                        href={route("admin.doctors.index")}
                        className="inline-flex items-center gap-2 text-sm font-bold transition-colors text-slate-500 hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400"
                    >
                        <IconArrowLeft size={16} /> Kembali ke Daftar Dokter
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                            Edit Profil Dokter
                        </h1>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                            Perbarui informasi pribadi dan kredensial akses
                            milik <strong>{doctor.name}</strong>.
                        </p>
                    </div>
                </div>

                {/* Form Card */}
                <div className="overflow-hidden bg-white border shadow-sm sm:rounded-3xl rounded-2xl dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                    <form onSubmit={submit} className="p-6 space-y-8 sm:p-10">
                        {/* Section 1: Informasi Dasar */}
                        <div className="space-y-6">
                            <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                                <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400">
                                    <IconUserEdit size={24} />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                    Informasi Dasar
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
                                            setData("name", e.target.value)
                                        }
                                        className="block w-full mt-2 transition-colors bg-slate-50 dark:bg-slate-800 dark:text-white border-slate-200 dark:border-slate-700 rounded-xl focus:border-amber-500 focus:ring-amber-500"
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
                                            setData("email", e.target.value)
                                        }
                                        className="block w-full mt-2 transition-colors bg-slate-50 dark:bg-slate-800 dark:text-white border-slate-200 dark:border-slate-700 rounded-xl focus:border-amber-500 focus:ring-amber-500"
                                        required
                                    />
                                    <InputError
                                        message={errors.email}
                                        className="mt-2"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Section 2: Keamanan & Password */}
                        <div className="pt-2 space-y-6">
                            <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                                <div className="p-2.5 rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                                    <IconShieldLock size={24} />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                    Keamanan Akun
                                </h3>
                            </div>

                            {/* Alert Box Info Password */}
                            <div className="flex items-start gap-3 p-4 border text-amber-800 bg-amber-50 dark:bg-amber-900/20 dark:text-amber-300 border-amber-200 dark:border-amber-800/50 rounded-xl">
                                <div>
                                    <p className="text-sm font-bold">
                                        💡 Informasi Reset Kata Sandi
                                    </p>
                                    <p className="mt-1 text-xs leading-relaxed opacity-90">
                                        Biarkan kedua kolom di bawah ini{" "}
                                        <strong>kosong</strong> jika Anda tidak
                                        ingin mengubah kata sandi milik dokter
                                        ini. Isi hanya jika dokter meminta reset
                                        kata sandi.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                <div>
                                    <InputLabel
                                        htmlFor="password"
                                        value="Kata Sandi Baru (Opsional)"
                                        className="font-bold text-slate-700 dark:text-slate-300"
                                    />
                                    <TextInput
                                        id="password"
                                        type="password"
                                        value={data.password}
                                        onChange={(e) =>
                                            setData("password", e.target.value)
                                        }
                                        className="block w-full mt-2 transition-colors bg-slate-50 dark:bg-slate-800 dark:text-white border-slate-200 dark:border-slate-700 rounded-xl focus:border-amber-500 focus:ring-amber-500"
                                        placeholder="••••••••"
                                    />
                                    <InputError
                                        message={errors.password}
                                        className="mt-2"
                                    />
                                </div>
                                <div>
                                    <InputLabel
                                        htmlFor="password_confirmation"
                                        value="Konfirmasi Kata Sandi Baru"
                                        className="font-bold text-slate-700 dark:text-slate-300"
                                    />
                                    <TextInput
                                        id="password_confirmation"
                                        type="password"
                                        value={data.password_confirmation}
                                        onChange={(e) =>
                                            setData(
                                                "password_confirmation",
                                                e.target.value,
                                            )
                                        }
                                        className="block w-full mt-2 transition-colors bg-slate-50 dark:bg-slate-800 dark:text-white border-slate-200 dark:border-slate-700 rounded-xl focus:border-amber-500 focus:ring-amber-500"
                                        placeholder="••••••••"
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
                                Simpan Perubahan
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}

EditDoctor.layout = (page: any) => (
    <DashboardLayout user={page.props.auth.user} header="Edit Akun Dokter">
        {page}
    </DashboardLayout>
);
