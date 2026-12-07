import React, { PropsWithChildren } from "react";
import Navbar from "@/Components/Landing/Navbar";
import Footer from "@/Components/Landing/Footer";

interface LandingLayoutProps {
    auth: { user: any };
    canLogin: boolean;
    canRegister: boolean;
}

export default function LandingLayout({
    auth,
    canLogin,
    canRegister,
    children,
}: PropsWithChildren<LandingLayoutProps>) {
    return (
        <div className="flex flex-col min-h-screen font-sans selection:bg-primary-500 selection:text-white">
            <Navbar auth={auth} canLogin={canLogin} canRegister={canRegister} />

            <main className="flex-grow pt-16">{children}</main>

            <Footer />
        </div>
    );
}
