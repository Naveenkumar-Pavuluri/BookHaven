// app/components/auth/LoginFormClient.tsx
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import styles from "./LoginFormClient.module.scss";

export default function LoginFormClient() {
    const router = useRouter();
    const { login, continueAsGuest, isAuthenticated } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    // If already logged in / guest, no reason to sit on the login page
    useEffect(() => {
        if (isAuthenticated) {
            router.push("/");
        }
    }, [isAuthenticated, router]);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError(null);
        setSubmitting(true);

        const result = await login(email, password);

        setSubmitting(false);

        if (!result.success) {
            setError(result.error ?? "Something went wrong. Please try again.");
            return;
        }

        router.push("/");
    };

    const handleGuest = () => {
        continueAsGuest();
        router.push("/");
    };

    return (
        <>
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <div className={styles.field}>
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        required
                    />
                </div>

                <div className={styles.field}>
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password"
                        required
                    />
                </div>

                {error && (
                    <p className={styles.error} role="alert">
                        {error}
                    </p>
                )}

                <button type="submit" className={styles.submitBtn} disabled={submitting}>
                    {submitting ? "Logging in…" : "Log In"}
                </button>
            </form>

            <div className={styles.divider}>
                <span>or</span>
            </div>

            <button type="button" className={styles.guestBtn} onClick={handleGuest}>
                Continue as Guest
            </button>

            <p className={styles.note}>
                This is a demo login — any valid-looking email and a password of 4+
                characters will work. No account is actually created.
            </p>
        </>
    );
}