import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import TextInput from "@/Components/TextInput";
import { Transition } from "@headlessui/react";
import { Link, useForm, usePage } from "@inertiajs/react";
import { FormEventHandler } from "react";
import { IconDeviceFloppy } from "@tabler/icons-react";

export default function UpdateProfileInformation({
    mustVerifyEmail,
    status,
    className = "",
}: {
    mustVerifyEmail: boolean;
    status?: string;
    className?: string;
}) {
    const user = usePage().props.auth.user;

    const { data, setData, patch, errors, processing, recentlySuccessful } =
        useForm({
            name: user.name,
            email: user.email,
        });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        patch(route("profile.update"));
    };

    return (
        <section className={className}>
            <header className="hidden">
                {/* Header sudah ditangani oleh pembungkus di Edit.tsx, jadi kita bisa sembunyikan atau hapus ini */}
                <h2 className="text-lg font-medium text-slate-900 dark:text-white">
                    Informasi Profil
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    Perbarui informasi profil dan alamat email akun Anda.
                </p>
            </header>

            <form onSubmit={submit} className="space-y-6">
                <div>
                    <InputLabel
                        htmlFor="name"
                        value="Nama Lengkap"
                        className="font-bold text-slate-700 dark:text-slate-300"
                    />

                    <TextInput
                        id="name"
                        className="block w-full mt-2 transition-colors bg-slate-50 dark:bg-slate-800 dark:text-white border-slate-200 dark:border-slate-700 rounded-xl focus:border-primary-500 focus:ring-primary-500"
                        value={data.name}
                        onChange={(e) => setData("name", e.target.value)}
                        required
                        isFocused
                        autoComplete="name"
                    />

                    <InputError className="mt-2" message={errors.name} />
                </div>

                <div>
                    <InputLabel
                        htmlFor="email"
                        value="Alamat Email"
                        className="font-bold text-slate-700 dark:text-slate-300"
                    />

                    <TextInput
                        id="email"
                        type="email"
                        className="block w-full mt-2 transition-colors bg-slate-50 dark:bg-slate-800 dark:text-white border-slate-200 dark:border-slate-700 rounded-xl focus:border-primary-500 focus:ring-primary-500"
                        value={data.email}
                        onChange={(e) => setData("email", e.target.value)}
                        required
                        autoComplete="username"
                    />

                    <InputError className="mt-2" message={errors.email} />
                </div>

                {mustVerifyEmail && user.email_verified_at === null && (
                    <div className="p-4 border rounded-xl bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800/50">
                        <p className="text-sm text-amber-800 dark:text-amber-300">
                            Alamat email Anda belum diverifikasi.{" "}
                            <Link
                                href={route("verification.send")}
                                method="post"
                                as="button"
                                className="font-bold underline rounded-md text-amber-600 dark:text-amber-400 hover:text-amber-900 dark:hover:text-amber-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
                            >
                                Klik di sini untuk mengirim ulang email
                                verifikasi.
                            </Link>
                        </p>

                        {status === "verification-link-sent" && (
                            <div className="mt-2 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                                Tautan verifikasi baru telah dikirim ke alamat
                                email Anda.
                            </div>
                        )}
                    </div>
                )}

                <div className="flex items-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <button
                        disabled={processing}
                        className="flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-white transition-all bg-primary-600 rounded-xl hover:bg-primary-700 disabled:opacity-50 shadow-md shadow-primary-200 dark:shadow-none hover:-translate-y-0.5"
                    >
                        <IconDeviceFloppy size={18} />
                        Simpan Perubahan
                    </button>

                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out duration-300"
                        enterFrom="opacity-0 translate-y-2"
                        enterTo="opacity-100 translate-y-0"
                        leave="transition ease-in-out duration-300"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                            Berhasil disimpan.
                        </p>
                    </Transition>
                </div>
            </form>
        </section>
    );
}
