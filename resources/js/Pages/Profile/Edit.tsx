import React from "react";
import { Head } from "@inertiajs/react";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { PageProps } from "@/types";
import DeleteUserForm from "./Partials/DeleteUserForm";
import UpdatePasswordForm from "./Partials/UpdatePasswordForm";
import UpdateProfileInformationForm from "./Partials/UpdateProfileInformationForm";
import {
    IconUserCircle,
    IconShieldLock,
    IconUserExclamation,
} from "@tabler/icons-react";

interface EditProps extends PageProps {
    mustVerifyEmail: boolean;
    status?: string;
}

const Edit = ({ auth, mustVerifyEmail, status }: EditProps) => {
    return (
        <>
            <Head title="Profil Saya" />

            <div className="mx-auto space-y-10 sm:space-y-12 max-w-7xl">
                {/* Header Section */}
                <div className="flex flex-col items-start gap-2 pb-6 border-b border-slate-200 dark:border-slate-800">
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                        Pengaturan Profil
                    </h1>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                        Kelola informasi akun, pengaturan keamanan, dan
                        preferensi sistem Anda.
                    </p>
                </div>

                {/* Section 1: Update Profile Information */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
                    <div className="md:col-span-1">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="flex items-center justify-center w-12 h-12 text-blue-600 transition-colors rounded-2xl bg-blue-50 dark:bg-blue-900/30 dark:text-blue-400 shrink-0">
                                <IconUserCircle size={26} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                Informasi Pribadi
                            </h3>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                            Perbarui nama lengkap dan alamat email profil akun
                            Anda. Pastikan Anda menggunakan email aktif untuk
                            menerima notifikasi penting dari sistem.
                        </p>
                    </div>
                    <div className="md:col-span-2">
                        <div className="p-6 transition-all bg-white border shadow-lg sm:p-10 rounded-3xl dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-slate-200/40 dark:shadow-none">
                            <UpdateProfileInformationForm
                                mustVerifyEmail={mustVerifyEmail}
                                status={status}
                                className="max-w-xl"
                            />
                        </div>
                    </div>
                </div>

                <div className="w-full h-px bg-slate-100 dark:bg-slate-800/60"></div>

                {/* Section 2: Update Password */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
                    <div className="md:col-span-1">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="flex items-center justify-center w-12 h-12 transition-colors rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400 shrink-0">
                                <IconShieldLock size={26} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                Keamanan Akun
                            </h3>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                            Pastikan akun Anda menggunakan kata sandi yang
                            panjang, acak, dan unik untuk tetap aman. Hindari
                            menggunakan kata sandi yang sama dengan aplikasi
                            lain.
                        </p>
                    </div>
                    <div className="md:col-span-2">
                        <div className="p-6 transition-all bg-white border shadow-lg sm:p-10 rounded-3xl dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-slate-200/40 dark:shadow-none">
                            <UpdatePasswordForm className="max-w-xl" />
                        </div>
                    </div>
                </div>

                <div className="w-full h-px bg-slate-100 dark:bg-slate-800/60"></div>

                {/* Section 3: Delete Account (Danger Zone) */}
                <div className="grid grid-cols-1 gap-8 pb-10 md:grid-cols-3 md:gap-12">
                    <div className="md:col-span-1">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="flex items-center justify-center w-12 h-12 text-red-600 transition-colors rounded-2xl bg-red-50 dark:bg-red-900/30 dark:text-red-400 shrink-0">
                                <IconUserExclamation size={26} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                Hapus Akun
                            </h3>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                            Setelah akun Anda dihapus, semua sumber daya dan
                            datanya akan dihapus secara permanen dari server
                            RetinaScan. Tindakan ini tidak dapat dibatalkan.
                        </p>
                    </div>
                    <div className="md:col-span-2">
                        <div className="p-6 transition-all border border-red-100 shadow-lg bg-red-50/30 sm:p-10 rounded-3xl dark:bg-red-900/10 dark:border-red-900/30 shadow-red-100/50 dark:shadow-none">
                            <DeleteUserForm className="max-w-xl" />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

Edit.layout = (page: any) => (
    <DashboardLayout user={page.props.auth.user} header="Pengaturan Profil">
        {page}
    </DashboardLayout>
);

export default Edit;
