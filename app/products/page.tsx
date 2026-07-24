// app/products/page.tsx
import type { Metadata } from "next";
import { Suspense } from "react";
import ProductListingClient from "@/components/product/ProductListingClient";
import styles from "./page.module.scss";

export const metadata: Metadata = {
    title: "Shop All Books",
    description:
        "Browse our full collection of books across fiction, non-fiction, sci-fi, biography, business, and self-help. Search and filter to find your next read.",
};

export default function ProductsPage() {
    return (
        <div className={styles.page}>
            <h1 className={styles.heading}>Shop All Books</h1>
            <Suspense fallback={<p className={styles.loading}>Loading books…</p>}>
                <ProductListingClient />
            </Suspense>
        </div>
    );
}