"use client";

import styles from "./SearchBar.module.scss";

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
    return (
        <div className={styles.searchBar}>
            <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
            >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
            </svg>
            <input
                type="search"
                placeholder="Search by title or author…"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                aria-label="Search books by title or author"
            />
        </div>
    );
}