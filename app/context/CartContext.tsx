// src/context/CartContext.tsx
"use client";

import {
    createContext,
    useContext,
    useEffect,
    useReducer,
    type ReactNode,
} from "react";
import type { Book, CartItem } from "@/types/book";

interface CartState {
    items: CartItem[];
}

type CartAction =
    | { type: "ADD_ITEM"; book: Book; quantity?: number }
    | { type: "REMOVE_ITEM"; bookId: string }
    | { type: "UPDATE_QUANTITY"; bookId: string; quantity: number }
    | { type: "CLEAR_CART" }
    | { type: "HYDRATE"; items: CartItem[] };

interface CartContextValue extends CartState {
    addItem: (book: Book, quantity?: number) => void;
    removeItem: (bookId: string) => void;
    updateQuantity: (bookId: string, quantity: number) => void;
    clearCart: () => void;
    totalItems: number;
    totalPrice: number;
}

const CART_STORAGE_KEY = "bookhaven_cart";

const CartContext = createContext<CartContextValue | undefined>(undefined);

function cartReducer(state: CartState, action: CartAction): CartState {
    switch (action.type) {
        case "ADD_ITEM": {
            const quantity = action.quantity ?? 1;
            const existing = state.items.find((item) => item.book.id === action.book.id);

            if (existing) {
                return {
                    items: state.items.map((item) =>
                        item.book.id === action.book.id
                            ? { ...item, quantity: item.quantity + quantity }
                            : item
                    ),
                };
            }

            return { items: [...state.items, { book: action.book, quantity }] };
        }

        case "REMOVE_ITEM":
            return { items: state.items.filter((item) => item.book.id !== action.bookId) };

        case "UPDATE_QUANTITY": {
            if (action.quantity <= 0) {
                return { items: state.items.filter((item) => item.book.id !== action.bookId) };
            }
            return {
                items: state.items.map((item) =>
                    item.book.id === action.bookId ? { ...item, quantity: action.quantity } : item
                ),
            };
        }

        case "CLEAR_CART":
            return { items: [] };

        case "HYDRATE":
            return { items: action.items };

        default:
            return state;
    }
}

export function CartProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(cartReducer, { items: [] });

    // Hydrate from localStorage on mount (client-only, avoids SSR mismatch)
    useEffect(() => {
        try {
            const stored = localStorage.getItem(CART_STORAGE_KEY);
            if (stored) {
                dispatch({ type: "HYDRATE", items: JSON.parse(stored) });
            }
        } catch {
            // Corrupt or inaccessible storage — start with an empty cart
        }
    }, []);

    // Persist on every change
    useEffect(() => {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
    }, [state.items]);

    const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = state.items.reduce(
        (sum, item) => sum + item.book.price * item.quantity,
        0
    );

    const value: CartContextValue = {
        items: state.items,
        addItem: (book, quantity) => dispatch({ type: "ADD_ITEM", book, quantity }),
        removeItem: (bookId) => dispatch({ type: "REMOVE_ITEM", bookId }),
        updateQuantity: (bookId, quantity) =>
            dispatch({ type: "UPDATE_QUANTITY", bookId, quantity }),
        clearCart: () => dispatch({ type: "CLEAR_CART" }),
        totalItems,
        totalPrice,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}