import type { Metadata } from "next";
import LoginFormClient from "@/components/auth/LoginFormClient";
import styles from "./page.module.scss";

export const metadata: Metadata = {
    title: "Login",
    description: "Log in to your BookHaven account, or continue as a guest to browse and shop.",
};

export default function LoginPage() {
    return (
        <div className={styles.page}>
            <div className={styles.card}>
                <h1>Welcome Back</h1>
                <p className={styles.subtitle}>Log in to your account, or continue as a guest.</p>
                <LoginFormClient />
            </div>
        </div>
    );
}