// app/context/AuthContext.tsx
"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

interface User {
    name: string;
    email: string;
}

interface AuthContextValue {
    user: User | null;
    isGuest: boolean;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
    continueAsGuest: () => void;
    logout: () => void;
}

const AUTH_STORAGE_KEY = "bookhaven_auth";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

type StoredAuth =
    | { mode: "user"; user: User }
    | { mode: "guest" }
    | null;

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isGuest, setIsGuest] = useState(false);
    const [hydrated, setHydrated] = useState(false);

    // Hydrate from localStorage on mount
    useEffect(() => {
        try {
            const stored = localStorage.getItem(AUTH_STORAGE_KEY);
            if (stored) {
                const parsed: StoredAuth = JSON.parse(stored);
                if (parsed?.mode === "user") {
                    setUser(parsed.user);
                } else if (parsed?.mode === "guest") {
                    setIsGuest(true);
                }
            }
        } catch {
            // Corrupt storage — fall through to logged-out state
        } finally {
            setHydrated(true);
        }
    }, []);

    // Persist whenever auth state changes (after initial hydration)
    useEffect(() => {
        if (!hydrated) return;

        let toStore: StoredAuth = null;
        if (user) toStore = { mode: "user", user };
        else if (isGuest) toStore = { mode: "guest" };

        if (toStore) {
            localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(toStore));
        } else {
            localStorage.removeItem(AUTH_STORAGE_KEY);
        }
    }, [user, isGuest, hydrated]);

    /**
     * Mock login — this project has no real backend, so this validates
     * shape only (non-empty email/password) and fabricates a user record.
     * This is a deliberate, documented assumption — see README.
     */
    const login = async (
        email: string,
        password: string
    ): Promise<{ success: boolean; error?: string }> => {
        await new Promise((resolve) => setTimeout(resolve, 400)); // simulate network delay

        if (!email.includes("@")) {
            return { success: false, error: "Please enter a valid email address." };
        }
        if (password.length < 4) {
            return { success: false, error: "Password must be at least 4 characters." };
        }

        const name = email.split("@")[0];
        setUser({ name, email });
        setIsGuest(false);
        return { success: true };
    };

    const continueAsGuest = () => {
        setIsGuest(true);
        setUser(null);
    };

    const logout = () => {
        setUser(null);
        setIsGuest(false);
        localStorage.removeItem(AUTH_STORAGE_KEY);
    };

    const value: AuthContextValue = {
        user,
        isGuest,
        isAuthenticated: !!user || isGuest,
        login,
        continueAsGuest,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}