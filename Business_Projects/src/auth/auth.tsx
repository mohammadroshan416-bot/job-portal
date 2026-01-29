import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export type AuthUser = {
  email: string;
  name: string;
  avatarUrl?: string;
};

type AuthContextValue = {
  user: AuthUser | null;
  openSignIn: () => void;
  closeSignIn: () => void;
  isSignInOpen: boolean;
  signOut: () => void;
  completeGoogleSignIn: (email: string) => { ok: true } | { ok: false; error: string };
};

const AuthContext = createContext<AuthContextValue | null>(null);

const STORAGE_KEY = "careerbridge.auth.user";

function deriveNameFromEmail(email: string) {
  const local = email.split("@")[0] || "";
  const pretty = local
    .split(/[._-]+/g)
    .filter(Boolean)
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(" ");
  return pretty || "Gmail User";
}

function isGmail(email: string) {
  const e = email.trim().toLowerCase();
  return e.endsWith("@gmail.com") || e.endsWith("@googlemail.com");
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isSignInOpen, setIsSignInOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as AuthUser;
      if (parsed?.email) setUser(parsed);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      if (!user) localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } catch {
      // ignore
    }
  }, [user]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isSignInOpen,
      openSignIn: () => setIsSignInOpen(true),
      closeSignIn: () => setIsSignInOpen(false),
      signOut: () => setUser(null),
      completeGoogleSignIn: (email: string) => {
        const normalized = email.trim().toLowerCase();
        if (!normalized) return { ok: false, error: "Please enter your email." };
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
          return { ok: false, error: "Please enter a valid email address." };
        }
        if (!isGmail(normalized)) {
          return { ok: false, error: "Please sign in using a Gmail account (@gmail.com)." };
        }

        setUser({
          email: normalized,
          name: deriveNameFromEmail(normalized),
        });
        setIsSignInOpen(false);
        return { ok: true };
      },
    }),
    [user, isSignInOpen]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
