import type { Book } from "@/types/book";
import ProductCard from "./ProductCard";
import styles from "./ProductGrid.module.scss";

interface ProductGridProps {
    books: Book[];
    columns?: number;
    emptyMessage?: string;
}

export default function ProductGrid({
    books,
    columns = 4,
    emptyMessage = "No books found. Try adjusting your search or filters.",
}: ProductGridProps) {
    if (books.length === 0) {
        return <p className={styles.empty}>{emptyMessage}</p>;
    }

    return (
        <div
            className={styles.grid}
            style={{ "--grid-columns": columns } as React.CSSProperties}
        >
            {books.map((book) => (
                <ProductCard key={book.id} book={book} />
            ))}
        </div>
    );
}