import { FormEventHandler, useState } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import { motion } from "framer-motion";
import Checkbox from "@/Components/Checkbox";
import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import TextInput from "@/Components/TextInput";
import {
    IconMail,
    IconLock,
    IconEye,
    IconEyeOff,
    IconShieldCheck,
    IconArrowLeft,
    IconLoader2,
} from "@tabler/icons-react";

export default function Login({
    status,
    canResetPassword,
}: {
    status?: string;
    canResetPassword: boolean;
}) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: "",
        password: "",
        remember: false as boolean,
    });

    const [showPassword, setShowPassword] = useState(false);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route("login"), {
            onFinish: () => reset("password"),
        });
    };

    return (
        <div className="flex min-h-screen font-sans transition-colors duration-300 bg-slate-50 dark:bg-slate-950">
            <Head title="Log in" />

            {/* --- BAGIAN KIRI: FORM LOGIN --- */}
            <div className="z-10 flex flex-col justify-center flex-1 px-4 py-12 sm:px-6 lg:flex-none lg:w-1/2 xl:w-5/12 lg:px-20 xl:px-24">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-sm mx-auto lg:w-96"
                >
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 mb-8 text-sm font-medium transition-colors text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400"
                    >
                        <IconArrowLeft size={16} /> Kembali ke Beranda
                    </Link>

                    <div>
                        <div className="flex items-center gap-2 mb-6">
                            <img
                                src="/assets/logo.png"
                                alt="Logo"
                                className="w-auto h-10 rounded-lg shadow-sm"
                            />
                            <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                                RetinaScan{" "}
                                <span className="text-primary-600">AI</span>
                            </span>
                        </div>
                        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                            Selamat Datang
                        </h2>
                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                            Silakan masuk ke akun tenaga medis Anda untuk
                            melanjutkan.
                        </p>
                    </div>

                    <div className="mt-8">
                        {status && (
                            <div className="p-4 mb-6 text-sm font-medium text-green-700 bg-green-100 rounded-xl dark:bg-green-900/50 dark:text-green-400">
                                {status}
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-6">
                            <div>
                                <InputLabel
                                    htmlFor="email"
                                    value="Alamat Email"
                                    className="font-semibold dark:text-slate-300"
                                />
                                <div className="relative mt-2">
                                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                                        <IconMail className="w-5 h-5 text-slate-400 dark:text-slate-500" />
                                    </div>
                                    <TextInput
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={data.email}
                                        placeholder="budi@gmail.com"
                                        className="block w-full pl-10 transition-colors bg-white dark:bg-slate-900 dark:border-slate-800 dark:text-white focus:border-primary-500 focus:ring-primary-500 rounded-xl placeholder:text-slate-400"
                                        autoComplete="username"
                                        isFocused={true}
                                        onChange={(e) =>
                                            setData("email", e.target.value)
                                        }
                                    />
                                </div>
                                <InputError
                                    message={errors.email}
                                    className="mt-2"
                                />
                            </div>

                            <div>
                                <div className="flex items-center justify-between">
                                    <InputLabel
                                        htmlFor="password"
                                        value="Password"
                                        className="font-semibold dark:text-slate-300"
                                    />
                                    {canResetPassword && (
                                        <Link
                                            href={route("password.request")}
                                            className="text-sm font-semibold transition-colors text-primary-600 hover:text-primary-500 dark:text-primary-400"
                                        >
                                            Lupa password?
                                        </Link>
                                    )}
                                </div>
                                <div className="relative mt-2">
                                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                                        <IconLock className="w-5 h-5 text-slate-400 dark:text-slate-500" />
                                    </div>
                                    <TextInput
                                        id="password"
                                        type={
                                            showPassword ? "text" : "password"
                                        }
                                        name="password"
                                        value={data.password}
                                        placeholder="••••••••"
                                        className="block w-full pl-10 pr-10 transition-colors bg-white dark:bg-slate-900 dark:border-slate-800 dark:text-white focus:border-primary-500 focus:ring-primary-500 rounded-xl placeholder:text-slate-400"
                                        autoComplete="current-password"
                                        onChange={(e) =>
                                            setData("password", e.target.value)
                                        }
                                    />
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                        className="absolute inset-y-0 right-0 flex items-center pr-3 transition-colors text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 focus:outline-none"
                                    >
                                        {showPassword ? (
                                            <IconEyeOff size={20} />
                                        ) : (
                                            <IconEye size={20} />
                                        )}
                                    </button>
                                </div>
                                <InputError
                                    message={errors.password}
                                    className="mt-2"
                                />
                            </div>

                            <div className="flex items-center">
                                <Checkbox
                                    name="remember"
                                    checked={data.remember}
                                    onChange={(e) =>
                                        setData("remember", e.target.checked)
                                    }
                                    className="rounded-md text-primary-600 border-slate-300 dark:border-slate-700 dark:bg-slate-900 focus:ring-primary-600"
                                />
                                <span className="text-sm ms-2 text-slate-600 dark:text-slate-400">
                                    Ingat saya
                                </span>
                            </div>

                            <div>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="flex items-center justify-center w-full gap-2 px-4 py-3.5 text-sm font-bold text-white transition-all rounded-xl bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-70 shadow-lg shadow-primary-200 dark:shadow-none hover:-translate-y-0.5"
                                >
                                    {processing ? (
                                        <>
                                            <IconLoader2
                                                className="animate-spin"
                                                size={20}
                                            />
                                            <span>Memproses...</span>
                                        </>
                                    ) : (
                                        "Masuk ke Sistem"
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </motion.div>
            </div>

            {/* --- BAGIAN KANAN: BACKGROUND & KONTEN --- */}
            <div className="relative hidden w-full overflow-hidden border-l border-slate-200 dark:border-slate-800 lg:block lg:w-1/2 xl:w-7/12 bg-gradient-to-br from-primary-500 via-primary-600 to-primary-800 dark:from-primary-600 dark:via-primary-800 dark:to-primary-950">
                {/* 1. Garis Lurus Pembatas (Straight Line Divider) */}
                <div className="absolute inset-y-0 left-0 w-[2px] bg-white/20 dark:bg-black/20 z-20"></div>

                {/* 2. Pattern Kotak-Kotak (Grid) */}
                <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff15_1px,transparent_1px),linear-gradient(to_bottom,#ffffff15_1px,transparent_1px)] bg-[size:32px_32px]"></div>

                {/* 3. Glowing Orbs Background */}
                <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-white/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4 z-0"></div>
                <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-black/20 dark:bg-black/40 rounded-full blur-[100px] translate-y-1/4 -translate-x-1/4 z-0"></div>

                {/* 4. Konten Kartu Kanan */}
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-12 pl-24 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="max-w-md p-10 border shadow-2xl backdrop-blur-xl bg-white/10 rounded-[2.5rem] border-white/20"
                    >
                        <div className="flex items-center justify-center w-20 h-20 mx-auto mb-8 bg-white shadow-2xl rounded-3xl text-primary-600">
                            <IconShieldCheck size={48} stroke={1.5} />
                        </div>
                        <h3 className="mb-4 text-3xl font-black tracking-tight text-white uppercase">
                            Keamanan & Privasi
                        </h3>
                        <div className="w-12 h-1.5 bg-white/30 mx-auto mb-6 rounded-full"></div>
                        <p className="text-lg leading-relaxed text-slate-100 opacity-90">
                            Seluruh data citra medis dienkripsi menggunakan
                            standar keamanan tingkat tinggi untuk menjamin
                            kerahasiaan diagnosis pasien.
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
