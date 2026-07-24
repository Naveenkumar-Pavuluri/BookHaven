// app/components/layout/Header.tsx
"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import styles from "./Header.module.scss";

const NAV_LINKS = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Books" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
];

export default function Header() {
    const pathname = usePathname();
    const { totalItems } = useCart();
    const { user, isGuest, logout } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className={styles.header}>
            <div className={styles.inner}>
                <Link href="/" className={styles.logo} aria-label="BookHaven home">
                    Book<span>Haven</span>
                </Link>

                <nav
                    className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}
                    aria-label="Primary"
                >
                    <ul>
                        {NAV_LINKS.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className={pathname === link.href ? styles.activeLink : undefined}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className={styles.actions}>
                    {user ? (
                        <div className={styles.userBadge}>
                            <span>Hi, {user.name}</span>
                            <button onClick={logout} className={styles.logoutBtn} type="button">
                                Log out
                            </button>
                        </div>
                    ) : isGuest ? (
                        <div className={styles.userBadge}>
                            <span>Browsing as guest</span>
                            <button onClick={logout} className={styles.logoutBtn} type="button">
                                Log out
                            </button>
                        </div>
                    ) : (
                        <Link href="/login" className={styles.loginLink}>
                            Login
                        </Link>
                    )}

                    <Link href="/cart" className={styles.cartLink} aria-label={`Cart, ${totalItems} items`}>
                        <svg
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            aria-hidden="true"
                        >
                            <circle cx="9" cy="21" r="1" />
                            <circle cx="20" cy="21" r="1" />
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                        </svg>
                        {totalItems > 0 && <span className={styles.cartBadge}>{totalItems}</span>}
                    </Link>

                    <button
                        className={styles.menuToggle}
                        onClick={() => setMenuOpen((open) => !open)}
                        aria-label="Toggle menu"
                        aria-expanded={menuOpen}
                        type="button"
                    >
                        <span />
                        <span />
                        <span />
                    </button>
                </div>
            </div>
        </header>
    );
}