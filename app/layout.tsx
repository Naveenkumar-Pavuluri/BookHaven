// app/layout.tsx
import type { Metadata } from "next";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import "./globals.scss";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

export const metadata: Metadata = {
    title: {
        default: "BookHaven — Your Next Great Read",
        template: "%s | BookHaven",
    },
    description:
        "Discover, browse, and shop a curated collection of fiction, non-fiction, sci-fi, and business books at BookHaven.",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>
                <AuthProvider>
                    <CartProvider>
                        <Header />
                        <main>{children}</main>
                        <Footer />
                    </CartProvider>
                </AuthProvider>
            </body>
        </html>
    );
}