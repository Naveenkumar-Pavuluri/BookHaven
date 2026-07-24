// src/lib/utils.ts
import type { Book } from "@/types/book";

/**
 * Formats a number as INR currency, e.g. 499 -> "₹499"
 */
export function formatPrice(price: number): string {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(price);
}

/**
 * Returns the discount percentage between originalPrice and price.
 * Returns null if there's no discount to show.
 */
export function getDiscountPercent(book: Pick<Book, "price" | "originalPrice">): number | null {
    if (!book.originalPrice || book.originalPrice <= book.price) return null;
    const discount = ((book.originalPrice - book.price) / book.originalPrice) * 100;
    return Math.round(discount);
}

/**
 * Converts an arbitrary string into a URL-friendly slug.
 * Used mainly if you ever add books dynamically instead of from static JSON.
 */
export function slugify(input: string): string {
    return input
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-");
}

/**
 * Truncates text to a max length, adding an ellipsis if cut short.
 */
export function truncate(text: string, maxLength: number): string {
    if (text.length <= maxLength) return text;
    return `${text.slice(0, maxLength).trimEnd()}…`;
}

/**
 * Clamps a rating value between 0 and 5, used defensively before rendering stars.
 */
export function clampRating(rating: number): number {
    return Math.min(5, Math.max(0, rating));
}

/**
 * Computes the total price for a cart (quantity-aware).
 */
export function calculateCartTotal(items: { book: Book; quantity: number }[]): number {
    return items.reduce((sum, item) => sum + item.book.price * item.quantity, 0);
}