import React from "react";
import { IconEye } from "@tabler/icons-react";

export default function Footer() {
    return (
        <footer className="py-8 transition-colors duration-300 bg-white border-t dark:bg-slate-900 border-slate-200 dark:border-slate-800">
            <div className="flex flex-col items-center px-4 mx-auto text-center max-w-7xl sm:px-6 lg:px-8">
                <p className="text-sm transition-colors text-slate-500 dark:text-slate-400">
                    &copy; {new Date().getFullYear()} RetinaScan AI. Seluruh hak
                    cipta dilindungi.
                </p>

                <p className="mt-2 text-xs transition-colors text-slate-400 dark:text-slate-500">
                    Dikembangkan oleh{" "}
                    <span className="font-semibold text-slate-500 dark:text-slate-400">
                        Asmadi Hidayat
                    </span>{" "}
                    untuk keperluan Skripsi Rekayasa Perangkat Lunak.
                </p>
            </div>
        </footer>
    );
}
