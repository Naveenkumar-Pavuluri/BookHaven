// src/types/book.ts

export interface BookSpecifications {
    isbn: string;
    pages: number;
    language: string;
    publisher: string;
    publishedYear: number;
    format: "Hardcover" | "Paperback" | "eBook";
}

export interface Book {
    id: string;
    slug: string;
    title: string;
    author: string;
    category: BookCategory;
    price: number;
    originalPrice?: number;
    rating: number;
    reviewCount: number;
    coverImage: string;
    shortDescription: string;
    description: string;
    specifications: BookSpecifications;
    inStock: boolean;
    featured: boolean;
    tags: string[];
}

export type BookCategory =
    | "Fiction"
    | "Non-Fiction"
    | "Sci-Fi"
    | "Biography"
    | "Self-Help"
    | "Business";

export interface CartItem {
    book: Book;
    quantity: number;
}