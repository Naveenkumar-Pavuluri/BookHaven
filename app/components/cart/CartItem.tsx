"use client";

import Link from "next/link";
import Image from "next/image";
import type { CartItem as CartItemType } from "@/types/book";
import { formatPrice } from "@/lib/utils";
import styles from "./CartItem.module.scss";

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (bookId: string, quantity: number) => void;
  onRemove: (bookId: string) => void;
}

export default function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  const { book, quantity } = item;
  const lineTotal = book.price * quantity;

  return (
    <li className={styles.item}>
      <Link href={`/products/${book.slug}`} className={styles.imageWrap}>
        <Image
          src={book.coverImage}
          alt={`Cover of ${book.title}`}
          fill
          sizes="100px"
          className={styles.image}
        />
      </Link>

      <div className={styles.details}>
        <Link href={`/products/${book.slug}`} className={styles.title}>
          {book.title}
        </Link>
        <p className={styles.author}>{book.author}</p>
        <p className={styles.unitPrice}>{formatPrice(book.price)} each</p>
      </div>

      <div className={styles.quantityStepper}>
        <button
          type="button"
          onClick={() => onUpdateQuantity(book.id, quantity - 1)}
          aria-label={`Decrease quantity of ${book.title}`}
        >
          −
        </button>
        <span>{quantity}</span>
        <button
          type="button"
          onClick={() => onUpdateQuantity(book.id, quantity + 1)}
          aria-label={`Increase quantity of ${book.title}`}
        >
          +
        </button>
      </div>

      <p className={styles.lineTotal}>{formatPrice(lineTotal)}</p>

      <button
        type="button"
        className={styles.removeBtn}
        onClick={() => onRemove(book.id)}
        aria-label={`Remove ${book.title} from cart`}
      >
        Remove
      </button>
    </li>
  );
}