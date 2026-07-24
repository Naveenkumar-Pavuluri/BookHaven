import type { Metadata } from "next";
import CartClient from "@/components/cart/CartClient";
import styles from "./page.module.scss";

export const metadata: Metadata = {
    title: "Your Cart",
    description: "Review the books in your cart and proceed to checkout.",
};

export default function CartPage() {
    return (
        <div className={styles.page}>
            <h1 className={styles.heading}>Your Cart</h1>
            <CartClient />
        </div>
    );
}