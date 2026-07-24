"use client";

import { useState } from "react";
import Image from "next/image";
import type { Book } from "@/types/book";
import { useCart } from "@/context/CartContext";
import { formatPrice, getDiscountPercent, clampRating } from "@/lib/utils";
import styles from "./ProductDetailClient.module.scss";

interface ProductDetailClientProps {
    book: Book;
}

export default function ProductDetailClient({ book }: ProductDetailClientProps) {
    const { addItem } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [added, setAdded] = useState(false);

    const discount = getDiscountPercent(book);
    const rating = clampRating(book.rating);

    const handleAddToCart = () => {
        addItem(book, quantity);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    return (
        <article className={styles.detail}>
            <div className={styles.imageWrap}>
                <Image
                    src={book.coverImage}
                    alt={`Cover of ${book.title} by ${book.author}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className={styles.image}
                    priority
                />
                {discount && <span className={styles.discountBadge}>-{discount}%</span>}
            </div>

            <div className={styles.info}>
                <p className={styles.category}>{book.category}</p>
                <h1>{book.title}</h1>
                <p className={styles.author}>by {book.author}</p>

                <div className={styles.rating} aria-label={`Rated ${rating} out of 5`}>
                    <span className={styles.stars}>
                        {"★".repeat(Math.round(rating))}
                        {"☆".repeat(5 - Math.round(rating))}
                    </span>
                    <span>{rating.toFixed(1)} ({book.reviewCount} reviews)</span>
                </div>

                <div className={styles.priceRow}>
                    <span className={styles.price}>{formatPrice(book.price)}</span>
                    {book.originalPrice && (
                        <span className={styles.originalPrice}>{formatPrice(book.originalPrice)}</span>
                    )}
                </div>

                <p className={styles.stockStatus} data-in-stock={book.inStock}>
                    {book.inStock ? "In Stock" : "Out of Stock"}
                </p>

                <h2>Description</h2>
                <p className={styles.description}>{book.description}</p>

                <div className={styles.purchaseRow}>
                    <div className={styles.quantityStepper}>
                        <button
                            type="button"
                            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                            aria-label="Decrease quantity"
                        >
                            −
                        </button>
                        <span>{quantity}</span>
                        <button
                            type="button"
                            onClick={() => setQuantity((q) => q + 1)}
                            aria-label="Increase quantity"
                        >
                            +
                        </button>
                    </div>

                    <button
                        type="button"
                        className={styles.addToCart}
                        onClick={handleAddToCart}
                        disabled={!book.inStock}
                    >
                        {added ? "Added ✓" : "Add to Cart"}
                    </button>
                </div>

                <h2>Specifications</h2>
                <table className={styles.specsTable}>
                    <tbody>
                        <tr>
                            <th scope="row">ISBN</th>
                            <td>{book.specifications.isbn}</td>
                        </tr>
                        <tr>
                            <th scope="row">Pages</th>
                            <td>{book.specifications.pages}</td>
                        </tr>
                        <tr>
                            <th scope="row">Language</th>
                            <td>{book.specifications.language}</td>
                        </tr>
                        <tr>
                            <th scope="row">Publisher</th>
                            <td>{book.specifications.publisher}</td>
                        </tr>
                        <tr>
                            <th scope="row">Published</th>
                            <td>{book.specifications.publishedYear}</td>
                        </tr>
                        <tr>
                            <th scope="row">Format</th>
                            <td>{book.specifications.format}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </article>
    );
}