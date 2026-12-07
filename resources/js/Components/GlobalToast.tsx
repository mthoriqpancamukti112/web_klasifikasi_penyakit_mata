import React, { useEffect } from "react";
import { usePage } from "@inertiajs/react";
import toast, { Toaster } from "react-hot-toast";

export default function GlobalToast() {
    // Menangkap data flash dan error validasi dari Laravel/Inertia
    const { flash, errors } = usePage<any>().props;

    useEffect(() => {
        // 1. Menampilkan Toast Sukses
        if (flash?.success) {
            toast.success(flash.success);
        }

        // 2. Menampilkan Toast Error (Berasal dari withErrors() controller)
        if (flash?.error) {
            toast.error(flash.error);
        }

        // 3. Menampilkan Toast Info atau Warning
        if (flash?.info) {
            toast(flash.info, { icon: "ℹ️" });
        }

        // 4. Otomatis Menangkap Error Validasi Form (Misal: Lupa isi input)
        if (errors && Object.keys(errors).length > 0) {
            // Ambil error pertama dari daftar error
            const firstErrorKey = Object.keys(errors)[0];
            toast.error(errors[firstErrorKey]);
        }
    }, [flash, errors]); // Efek ini akan berjalan setiap kali 'flash' atau 'errors' berubah

    return (
        <Toaster
            position="top-right"
            reverseOrder={false}
            toastOptions={{
                // Styling Default (Glassmorphism Modern)
                className:
                    "backdrop-blur-md bg-white/90 dark:bg-slate-900/90 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 shadow-2xl font-sans",
                style: {
                    borderRadius: "16px",
                    padding: "16px",
                    fontSize: "14px",
                    fontWeight: "600",
                },
                success: {
                    duration: 4000,
                    iconTheme: {
                        primary: "#10b981", // Emerald 500
                        secondary: "#ffffff",
                    },
                },
                error: {
                    duration: 5000,
                    iconTheme: {
                        primary: "#ef4444", // Red 500
                        secondary: "#ffffff",
                    },
                },
            }}
        />
    );
}
