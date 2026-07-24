"use client";

import type { BookCategory } from "@/types/book";
import styles from "./ProductFilters.module.scss";

const CATEGORIES: BookCategory[] = [
    "Fiction",
    "Non-Fiction",
    "Sci-Fi",
    "Biography",
    "Self-Help",
    "Business",
];

export type SortOption = "featured" | "price-asc" | "price-desc" | "rating";

interface ProductFiltersProps {
    selectedCategory: BookCategory | "All";
    onCategoryChange: (category: BookCategory | "All") => void;
    inStockOnly: boolean;
    onInStockChange: (value: boolean) => void;
    sortBy: SortOption;
    onSortChange: (value: SortOption) => void;
}

export default function ProductFilters({
    selectedCategory,
    onCategoryChange,
    inStockOnly,
    onInStockChange,
    sortBy,
    onSortChange,
}: ProductFiltersProps) {
    return (
        <div className={styles.filters}>
            <div className={styles.group}>
                <label htmlFor="category-filter">Category</label>
                <select
                    id="category-filter"
                    value={selectedCategory}
                    onChange={(e) => onCategoryChange(e.target.value as BookCategory | "All")}
                >
                    <option value="All">All Categories</option>
                    {CATEGORIES.map((category) => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>
            </div>

            <div className={styles.group}>
                <label htmlFor="sort-select">Sort by</label>
                <select
                    id="sort-select"
                    value={sortBy}
                    onChange={(e) => onSortChange(e.target.value as SortOption)}
                >
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                </select>
            </div>

            <label className={styles.checkbox}>
                <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => onInStockChange(e.target.checked)}
                />
                In stock only
            </label>
        </div>
    );
}