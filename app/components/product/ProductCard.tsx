// app/components/product/ProductCard.tsx
import Link from "next/link";
import Image from "next/image";
import type { Book } from "@/types/book";
import { formatPrice, getDiscountPercent, clampRating } from "@/lib/utils";
import styles from "./ProductCard.module.scss";

interface ProductCardProps {
    book: Book;
}

export default function ProductCard({ book }: ProductCardProps) {
    const discount = getDiscountPercent(book);
    const rating = clampRating(book.rating);

    return (
        <article className={styles.card}>
            <Link href={`/products/${book.slug}`} className={styles.imageLink}>
                <div className={styles.imageWrap}>
                    <Image
                        src={book.coverImage}
                        alt={`Cover of ${book.title} by ${book.author}`}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        className={styles.image}
                    />
                    {discount && <span className={styles.discountBadge}>-{discount}%</span>}
                    {!book.inStock && <span className={styles.stockBadge}>Out of Stock</span>}
                </div>

                <div className={styles.info}>
                    <p className={styles.category}>{book.category}</p>
                    <h3 className={styles.title}>{book.title}</h3>
                    <p className={styles.author}>{book.author}</p>

                    <div className={styles.rating} aria-label={`Rated ${rating} out of 5`}>
                        <span className={styles.stars}>{"★".repeat(Math.round(rating))}{"☆".repeat(5 - Math.round(rating))}</span>
                        <span className={styles.reviewCount}>({book.reviewCount})</span>
                    </div>

                    <div className={styles.priceRow}>
                        <span className={styles.price}>{formatPrice(book.price)}</span>
                        {book.originalPrice && (
                            <span className={styles.originalPrice}>{formatPrice(book.originalPrice)}</span>
                        )}
                    </div>
                </div>
            </Link>
        </article>
    );
}