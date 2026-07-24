"use client";

import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import styles from "./CartSummary.module.scss";

interface CartSummaryProps {
    totalItems: number;
    totalPrice: number;
}

const SHIPPING_THRESHOLD = 999;
const SHIPPING_COST = 60;

export default function CartSummary({ totalItems, totalPrice }: CartSummaryProps) {
    const shipping = totalPrice >= SHIPPING_THRESHOLD || totalPrice === 0 ? 0 : SHIPPING_COST;
    const grandTotal = totalPrice + shipping;

    return (
        <div className={styles.summary}>
            <h2>Order Summary</h2>

            <div className={styles.row}>
                <span>Subtotal ({totalItems} {totalItems === 1 ? "item" : "items"})</span>
                <span>{formatPrice(totalPrice)}</span>
            </div>

            <div className={styles.row}>
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
            </div>

            {shipping > 0 && (
                <p className={styles.shippingNote}>
                    Add {formatPrice(SHIPPING_THRESHOLD - totalPrice)} more for free shipping
                </p>
            )}

            <div className={styles.total}>
                <span>Total</span>
                <span>{formatPrice(grandTotal)}</span>
            </div>

            <button type="button" className={styles.checkoutBtn} disabled={totalItems === 0}>
                Proceed to Checkout
            </button>
        </div>
    );
}