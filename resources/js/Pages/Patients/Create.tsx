import React, { FormEventHandler } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import DashboardLayout from "@/Layouts/DashboardLayout";
import InputLabel from "@/Components/InputLabel";
import InputError from "@/Components/InputError";
import { PageProps } from "@/types";
import {
    IconArrowLeft,
    IconDeviceFloppy,
    IconLoader2,
    IconUserPlus,
    IconIdBadge2,
    IconUser,
    IconCalendarEvent,
    IconGenderMale,
    IconGenderFemale,
    IconMapPin,
} from "@tabler/icons-react";

export default function PatientCreate({ auth }: PageProps) {
    const { data, setData, post, processing, errors } = useForm({
        nik: "",
        name: "",
        gender: "",
        date_of_birth: "",
        address: "",
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route("patients.store"));
    };

    return (
        <>
            <Head title="Tambah Pasien" />

            <div className="mx-auto space-y-6 max-w-7xl">
                {/* Header */}
                <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <Link
                            href={route("patients.index")}
                            className="inline-flex items-center gap-2 mb-2 text-sm font-bold transition-colors text-slate-500 hover:text-primary-600 dark:text-slate-400"
                        >
                            <IconArrowLeft size={16} /> Kembali ke Daftar Pasien
                        </Link>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                            Registrasi Pasien Baru
                        </h1>
                        <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
                            Masukkan data demografi pasien dengan lengkap dan
                            benar sesuai KTP.
                        </p>
                    </div>
                </div>

                {/* Form Card */}
                <div className="p-6 bg-white border shadow-xl rounded-3xl dark:bg-slate-900 border-slate-200 dark:border-slate-800 sm:p-10">
                    <form onSubmit={submit} className="space-y-6">
                        <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                            <div className="p-2.5 rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400">
                                <IconUserPlus size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                Informasi Demografi
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                            {/* NIK */}
                            <div className="sm:col-span-2 lg:col-span-1">
                                <InputLabel
                                    htmlFor="nik"
                                    value="Nomor Induk Kependudukan"
                                    className="font-bold dark:text-slate-300"
                                />
                                <div className="relative mt-2">
                                    <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                                        <IconIdBadge2 size={20} />
                                    </div>
                                    <input
                                        id="nik"
                                        type="number"
                                        value={data.nik}
                                        onChange={(e) =>
                                            setData("nik", e.target.value)
                                        }
                                        className="block w-full py-2.5 pl-11 border-slate-200 focus:border-primary-500 focus:ring-primary-500 bg-slate-50 dark:bg-slate-800 dark:text-white dark:border-slate-700 rounded-xl sm:text-sm transition-colors"
                                        placeholder="16 Digit NIK"
                                        required
                                    />
                                </div>
                                <InputError
                                    message={errors.nik}
                                    className="mt-2"
                                />
                            </div>

                            {/* Nama Lengkap */}
                            <div className="sm:col-span-2 lg:col-span-1">
                                <InputLabel
                                    htmlFor="name"
                                    value="Nama Lengkap"
                                    className="font-bold dark:text-slate-300"
                                />
                                <div className="relative mt-2">
                                    <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                                        <IconUser size={20} />
                                    </div>
                                    <input
                                        id="name"
                                        type="text"
                                        value={data.name}
                                        onChange={(e) =>
                                            setData("name", e.target.value)
                                        }
                                        className="block w-full py-2.5 pl-11 border-slate-200 focus:border-primary-500 focus:ring-primary-500 bg-slate-50 dark:bg-slate-800 dark:text-white dark:border-slate-700 rounded-xl sm:text-sm transition-colors"
                                        placeholder="Sesuai KTP"
                                        required
                                    />
                                </div>
                                <InputError
                                    message={errors.name}
                                    className="mt-2"
                                />
                            </div>

                            {/* Tanggal Lahir */}
                            <div className="sm:col-span-2 lg:col-span-1">
                                <InputLabel
                                    htmlFor="date_of_birth"
                                    value="Tanggal Lahir"
                                    className="font-bold dark:text-slate-300"
                                />
                                <div className="relative mt-2">
                                    <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                                        <IconCalendarEvent size={20} />
                                    </div>
                                    <input
                                        id="date_of_birth"
                                        type="date"
                                        value={data.date_of_birth}
                                        onChange={(e) =>
                                            setData(
                                                "date_of_birth",
                                                e.target.value,
                                            )
                                        }
                                        className="block w-full py-2.5 pl-11 border-slate-200 focus:border-primary-500 focus:ring-primary-500 bg-slate-50 dark:bg-slate-800 dark:text-white dark:border-slate-700 rounded-xl sm:text-sm transition-colors"
                                        required
                                    />
                                </div>
                                <InputError
                                    message={errors.date_of_birth}
                                    className="mt-2"
                                />
                            </div>

                            {/* Jenis Kelamin (Modern Segmented Cards) */}
                            <div className="sm:col-span-2 lg:col-span-1">
                                <InputLabel
                                    value="Jenis Kelamin"
                                    className="font-bold dark:text-slate-300"
                                />
                                <div className="grid grid-cols-2 gap-3 mt-2">
                                    {/* Opsi Laki-laki */}
                                    <label
                                        className={`cursor-pointer flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border-2 font-bold text-sm transition-all
                                            ${
                                                data.gender === "L"
                                                    ? "border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                                                    : "border-slate-200 bg-white text-slate-500 hover:border-blue-200 hover:bg-blue-50/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:border-slate-600"
                                            }
                                        `}
                                    >
                                        <input
                                            type="radio"
                                            name="gender"
                                            value="L"
                                            className="hidden"
                                            onChange={(e) =>
                                                setData(
                                                    "gender",
                                                    e.target.value,
                                                )
                                            }
                                            required
                                        />
                                        <IconGenderMale
                                            size={20}
                                            className={
                                                data.gender === "L"
                                                    ? "text-blue-600 dark:text-blue-400"
                                                    : ""
                                            }
                                        />
                                        Laki-laki
                                    </label>

                                    {/* Opsi Perempuan */}
                                    <label
                                        className={`cursor-pointer flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border-2 font-bold text-sm transition-all
                                            ${
                                                data.gender === "P"
                                                    ? "border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400"
                                                    : "border-slate-200 bg-white text-slate-500 hover:border-rose-200 hover:bg-rose-50/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:border-slate-600"
                                            }
                                        `}
                                    >
                                        <input
                                            type="radio"
                                            name="gender"
                                            value="P"
                                            className="hidden"
                                            onChange={(e) =>
                                                setData(
                                                    "gender",
                                                    e.target.value,
                                                )
                                            }
                                            required
                                        />
                                        <IconGenderFemale
                                            size={20}
                                            className={
                                                data.gender === "P"
                                                    ? "text-rose-600 dark:text-rose-400"
                                                    : ""
                                            }
                                        />
                                        Perempuan
                                    </label>
                                </div>
                                <InputError
                                    message={errors.gender}
                                    className="mt-2"
                                />
                            </div>

                            {/* Alamat */}
                            <div className="sm:col-span-2">
                                <InputLabel
                                    htmlFor="address"
                                    value="Alamat Lengkap"
                                    className="font-bold dark:text-slate-300"
                                />
                                <div className="relative mt-2">
                                    <div className="absolute top-3 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                                        <IconMapPin size={20} />
                                    </div>
                                    <textarea
                                        id="address"
                                        rows={3}
                                        value={data.address}
                                        onChange={(e) =>
                                            setData("address", e.target.value)
                                        }
                                        className="block w-full py-2.5 pl-11 shadow-sm resize-none border-slate-200 focus:border-primary-500 focus:ring-primary-500 rounded-xl bg-slate-50 dark:bg-slate-800 dark:text-white dark:border-slate-700 sm:text-sm transition-colors"
                                        placeholder="Jalan, RT/RW, Kelurahan, Kecamatan, Kota..."
                                        required
                                    ></textarea>
                                </div>
                                <InputError
                                    message={errors.address}
                                    className="mt-2"
                                />
                            </div>
                        </div>

                        {/* Tombol Simpan */}
                        <div className="flex justify-end pt-6 mt-6 border-t border-slate-100 dark:border-slate-800">
                            <button
                                type="submit"
                                disabled={processing}
                                className="flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-bold text-white transition-all bg-primary-600 rounded-xl hover:bg-primary-700 disabled:opacity-50 shadow-lg shadow-primary-200 dark:shadow-none hover:-translate-y-0.5"
                            >
                                {processing ? (
                                    <IconLoader2
                                        className="animate-spin"
                                        size={20}
                                    />
                                ) : (
                                    <IconDeviceFloppy size={20} />
                                )}
                                Simpan Data Pasien
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}

PatientCreate.layout = (page: any) => (
    <DashboardLayout user={page.props.auth.user} header="Tambah Pasien Baru">
        {page}
    </DashboardLayout>
);
