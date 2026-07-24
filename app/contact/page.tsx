// app/contact/page.tsx
import type { Metadata } from "next";
import ContactFormClient from "@/components/contact/ContactFormClient";
import styles from "./page.module.scss";

export const metadata: Metadata = {
    title: "Contact Us",
    description: "Get in touch with the BookHaven team — questions, feedback, or order help.",
};

export default function ContactPage() {
    return (
        <div className={styles.page}>
            <h1 className={styles.heading}>Contact Us</h1>
            <p className={styles.intro}>
                Have a question about an order, a book recommendation, or just want
                to say hello? Send us a message and we&apos;ll get back to you.
            </p>

            <div className={styles.layout}>
                <ContactFormClient />

                <div className={styles.infoCard}>
                    <h2>Other Ways to Reach Us</h2>
                    <ul>
                        <li>
                            <strong>Email</strong>
                            <span>support@bookhaven.example</span>
                        </li>
                        <li>
                            <strong>Phone</strong>
                            <span>+91 98765 43210</span>
                        </li>
                        <li>
                            <strong>Hours</strong>
                            <span>Mon–Sat, 10am–6pm IST</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}