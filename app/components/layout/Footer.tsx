// app/components/layout/Footer.tsx
import Link from "next/link";
import styles from "./Footer.module.scss";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.inner}>
                <div className={styles.brand}>
                    <p className={styles.logo}>
                        Book<span>Haven</span>
                    </p>
                    <p className={styles.tagline}>Curated books for curious minds.</p>
                </div>

                <nav className={styles.links} aria-label="Footer">
                    <div>
                        <h3>Shop</h3>
                        <ul>
                            <li>
                                <Link href="/products">All Books</Link>
                            </li>
                            <li>
                                <Link href="/products?category=Fiction">Fiction</Link>
                            </li>
                            <li>
                                <Link href="/products?category=Sci-Fi">Sci-Fi</Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3>Company</h3>
                        <ul>
                            <li>
                                <Link href="/about">About Us</Link>
                            </li>
                            <li>
                                <Link href="/contact">Contact</Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3>Account</h3>
                        <ul>
                            <li>
                                <Link href="/login">Login</Link>
                            </li>
                            <li>
                                <Link href="/cart">Cart</Link>
                            </li>
                        </ul>
                    </div>
                </nav>
            </div>

            <div className={styles.bottom}>
                <p>&copy; {new Date().getFullYear()} BookHaven. All rights reserved.</p>
            </div>
        </footer>
    );
}