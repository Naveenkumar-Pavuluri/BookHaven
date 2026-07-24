// app/about/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import styles from "./page.module.scss";

export const metadata: Metadata = {
    title: "About Us",
    description:
        "Learn about BookHaven's mission to connect readers with books that matter, curated by people who actually read them.",
};

export default function AboutPage() {
    return (
        <div className={styles.page}>
            <section className={styles.hero} aria-labelledby="about-heading">
                <div className={styles.heroText}>
                    <h1 id="about-heading">About BookHaven</h1>
                    <p>
                        We started BookHaven with a simple belief: every reader deserves
                        books chosen by people, not algorithms. What began as a small
                        curated shelf has grown into a home for readers who want more
                        than a bestseller list.
                    </p>
                </div>
                <div className={styles.heroImageWrap}>
                    <Image
                        src="https://placehold.co/800x600/2c2416/f5e6d3/png?text=About+Our+Bookstore"
                        alt="BookHaven storefront illustration"
                        fill
                        sizes="(max-width: 768px) 100vw, 45vw"
                        className={styles.heroImage}
                    />
                </div>
            </section>

            <section className={styles.values} aria-labelledby="values-heading">
                <h2 id="values-heading">What We Stand For</h2>
                <div className={styles.valueGrid}>
                    <article>
                        <h3>Curated, Not Algorithmic</h3>
                        <p>Every title on BookHaven is hand-picked, not surfaced by a recommendation engine.</p>
                    </article>
                    <article>
                        <h3>Honest Descriptions</h3>
                        <p>We write descriptions that tell you what a book is actually like no inflated marketing copy.</p>
                    </article>
                    <article>
                        <h3>Fair Pricing</h3>
                        <p>Competitive prices with free shipping over ₹999, no hidden fees at checkout.</p>
                    </article>
                </div>
            </section>
        </div>
    );
}