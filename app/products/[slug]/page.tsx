// app/products/[slug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import booksData from "@/data/books.json";
import type { Book } from "@/types/book";
import ProductDetailClient from "@/components/product/ProductDetailClient";
import styles from "./page.module.scss";

const books = booksData as Book[];

interface PageProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return books.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const book = books.find((b) => b.slug === slug);

    if (!book) {
        return { title: "Book Not Found" };
    }

    return {
        title: book.title,
        description: book.shortDescription,
        openGraph: {
            title: book.title,
            description: book.shortDescription,
            images: [book.coverImage],
        },
    };
}

export default async function ProductDetailPage({ params }: PageProps) {
    const { slug } = await params;
    const book = books.find((b) => b.slug === slug);

    if (!book) {
        notFound();
    }

    return (
        <div className={styles.page}>
            <ProductDetailClient book={book} />
        </div>
    );
}