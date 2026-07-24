"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";
import styles from "./CartClient.module.scss";

export default function CartClient() {
    const { items, updateQuantity, removeItem, totalItems, totalPrice } = useCart();

    if (items.length === 0) {
        return (
            <div className={styles.empty}>
                <p>Your cart is empty.</p>
                <Link href="/products" className={styles.browseLink}>
                    Browse Books
                </Link>
            </div>
        );
    }

    return (
        <div className={styles.layout}>
            <ul className={styles.itemList}>
                {items.map((item) => (
                    <CartItem
                        key={item.book.id}
                        item={item}
                        onUpdateQuantity={updateQuantity}
                        onRemove={removeItem}
                    />
                ))}
            </ul>

            <CartSummary totalItems={totalItems} totalPrice={totalPrice} />
        </div>
    );
}