import { useEffect, useState } from "react";

export default function useDarkMode() {
    // Cek apakah ada tema yang tersimpan di localStorage, jika tidak, default 'light'
    const [theme, setTheme] = useState(
        typeof window !== "undefined" ? localStorage.theme : "light",
    );

    const colorTheme = theme === "dark" ? "light" : "dark";

    useEffect(() => {
        const root = window.document.documentElement;

        // Hapus class tema lama, tambahkan class tema baru ke tag <html>
        root.classList.remove(colorTheme);
        root.classList.add(theme);

        // Simpan ke localStorage
        if (typeof window !== "undefined") {
            localStorage.setItem("theme", theme);
        }
    }, [theme, colorTheme]);

    return [colorTheme, setTheme] as const;
}
