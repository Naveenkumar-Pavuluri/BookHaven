"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import booksData from "@/data/books.json";
import type { Book, BookCategory } from "@/types/book";
import ProductGrid from "./ProductGrid";
import SearchBar from "./SearchBar";
import ProductFilters, { type SortOption } from "./ProductFilters";
import styles from "./ProductListingClient.module.scss";

const books = booksData as Book[];

export default function ProductListingClient() {
    const searchParams = useSearchParams();
    const categoryFromUrl = searchParams.get("category") as BookCategory | null;

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState<BookCategory | "All">(
        categoryFromUrl ?? "All"
    );
    const [inStockOnly, setInStockOnly] = useState(false);
    const [sortBy, setSortBy] = useState<SortOption>("featured");

    const filteredBooks = useMemo(() => {
        let result = books;

        if (search.trim()) {
            const query = search.trim().toLowerCase();
            result = result.filter(
                (book) =>
                    book.title.toLowerCase().includes(query) ||
                    book.author.toLowerCase().includes(query)
            );
        }

        if (category !== "All") {
            result = result.filter((book) => book.category === category);
        }

        if (inStockOnly) {
            result = result.filter((book) => book.inStock);
        }

        const sorted = [...result];
        switch (sortBy) {
            case "price-asc":
                sorted.sort((a, b) => a.price - b.price);
                break;
            case "price-desc":
                sorted.sort((a, b) => b.price - a.price);
                break;
            case "rating":
                sorted.sort((a, b) => b.rating - a.rating);
                break;
            default:
                sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
        }

        return sorted;
    }, [search, category, inStockOnly, sortBy]);

    return (
        <div className={styles.listing}>
            <div className={styles.controls}>
                <SearchBar value={search} onChange={setSearch} />
                <ProductFilters
                    selectedCategory={category}
                    onCategoryChange={setCategory}
                    inStockOnly={inStockOnly}
                    onInStockChange={setInStockOnly}
                    sortBy={sortBy}
                    onSortChange={setSortBy}
                />
            </div>

            <p className={styles.resultCount}>
                {filteredBooks.length} {filteredBooks.length === 1 ? "book" : "books"} found
            </p>

            <ProductGrid books={filteredBooks} />
        </div>
    );
}