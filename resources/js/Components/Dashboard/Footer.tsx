import React from "react";

export default function Footer() {
    return (
        <footer className="py-6 mt-auto transition-colors border-t bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800">
            <div className="flex flex-col items-center justify-between gap-4 px-4 mx-auto sm:px-6 lg:px-8 md:flex-row">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                    &copy; {new Date().getFullYear()} RetinaScan AI. Seluruh hak
                    cipta dilindungi.
                </p>
                <p className="text-xs text-slate-400 dark:text-slate-500">
                    Dikembangkan oleh{" "}
                    <span className="font-semibold">Asmadi Hidayat</span>
                </p>
            </div>
        </footer>
    );
}
