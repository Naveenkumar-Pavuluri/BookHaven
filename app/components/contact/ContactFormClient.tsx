"use client";

import { useState, type FormEvent } from "react";
import styles from "./ContactFormClient.module.scss";

export default function ContactFormClient() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        // No backend in this project — this simulates a successful submission.
        setSubmitted(true);
        setName("");
        setEmail("");
        setMessage("");
    };

    if (submitted) {
        return (
            <div className={styles.success}>
                <p>Thanks for reaching out — we&apos;ll get back to you soon.</p>
                <button type="button" onClick={() => setSubmitted(false)}>
                    Send another message
                </button>
            </div>
        );
    }

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.field}>
                <label htmlFor="name">Name</label>
                <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
            </div>

            <div className={styles.field}>
                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
            </div>

            <div className={styles.field}>
                <label htmlFor="message">Message</label>
                <textarea
                    id="message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                />
            </div>

            <button type="submit" className={styles.submitBtn}>
                Send Message
            </button>
        </form>
    );
}