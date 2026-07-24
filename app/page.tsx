import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import booksData from "@/data/books.json";
import type { Book } from "@/types/book";
import ProductGrid from "@/components/product/ProductGrid";
import styles from "./page.module.scss";

export const metadata: Metadata = {
    title: "BookHaven - Discover Your Next Great Read",
    description:
        "Browse a curated collection of fiction, sci-fi, biography, business, and self-help books at BookHaven. Free shipping on every order.",
};

const books = booksData as Book[];

export default function HomePage() {
    const featuredBooks = books.filter((book) => book.featured);

    return (
        <>
            <section className={styles.hero} aria-labelledby="hero-heading">
                <div className={styles.heroInner}>
                    <div className={styles.heroText}>
                        <h1 id="hero-heading">Discover Your Next Great Read</h1>
                        <p>
                            Hand-picked fiction, non-fiction, and everything in between
                            curated for readers who want more than a bestseller list.
                        </p>
                        <Link href="/products" className={styles.heroCta}>
                            Browse All Books
                        </Link>
                    </div>
                    <div className={styles.heroImageWrap}>
                        <Image
                            src="https://placehold.co/1600x700/2c2416/f5e6d3/png?text=Discover+Your+Next+Great+Read"
                            alt="Stack of curated books representing BookHaven's collection"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className={styles.heroImage}
                            priority
                        />
                    </div>
                </div>
            </section>

            <section className={styles.featured} aria-labelledby="featured-heading">
                <div className={styles.sectionInner}>
                    <div className={styles.sectionHeader}>
                        <h2 id="featured-heading">Featured Books</h2>
                        <Link href="/products" className={styles.viewAll}>
                            View all →
                        </Link>
                    </div>
                    <ProductGrid books={featuredBooks} columns={featuredBooks.length} />
                </div>
            </section>

            <section className={styles.categories} aria-labelledby="categories-heading">
                <div className={styles.sectionInner}>
                    <h2 id="categories-heading">Shop by Category</h2>
                    <div className={styles.categoryGrid}>
                        {["Fiction", "Non-Fiction", "Sci-Fi", "Biography", "Self-Help", "Business"].map(
                            (category) => (
                                <Link
                                    key={category}
                                    href={`/products?category=${encodeURIComponent(category)}`}
                                    className={styles.categoryCard}
                                >
                                    {category}
                                </Link>
                            )
                        )}
                    </div>
                </div>
            </section>
        </>
    );
}