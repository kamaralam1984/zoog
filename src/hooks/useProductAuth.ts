"use client";
import { useState, useEffect, useCallback } from "react";

const USER_KEY = "zoogel_user";
const TOKEN_KEY = "zoogel_access_token";
const PRODUCT_OUT_PREFIX = "zoogel_product_out_";

export interface ProductAuthUser {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: string;
}

// Per-product auth: global login is shared, logout is per-product.
// A user logged in globally is logged into ALL products by default.
// Logging out from one product only affects that product.
export function useProductAuth(productId?: string) {
  const [globalUser, setGlobalUser] = useState<ProductAuthUser | null>(null);
  const [productLoggedOut, setProductLoggedOut] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Load global user
    try {
      const raw = localStorage.getItem(USER_KEY);
      if (raw) setGlobalUser(JSON.parse(raw));
    } catch {}

    // Load per-product logout flag
    if (productId) {
      setProductLoggedOut(localStorage.getItem(`${PRODUCT_OUT_PREFIX}${productId}`) === "true");
    }

    setMounted(true);

    // Listen for storage changes (cross-tab login)
    const handler = (e: StorageEvent) => {
      if (e.key === USER_KEY) {
        try { setGlobalUser(e.newValue ? JSON.parse(e.newValue) : null); } catch {}
      }
      if (productId && e.key === `${PRODUCT_OUT_PREFIX}${productId}`) {
        setProductLoggedOut(e.newValue === "true");
      }
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, [productId]);

  // Logout from this product only (keeps global token + all other products logged in)
  const logoutFromProduct = useCallback(() => {
    if (!productId) return;
    localStorage.setItem(`${PRODUCT_OUT_PREFIX}${productId}`, "true");
    setProductLoggedOut(true);
  }, [productId]);

  // Sign back into this product (clears per-product flag, no new token needed)
  const loginToProduct = useCallback(() => {
    if (!productId) return;
    localStorage.removeItem(`${PRODUCT_OUT_PREFIX}${productId}`);
    setProductLoggedOut(false);
  }, [productId]);

  // Global logout — clears token AND all per-product flags
  const logoutGlobal = useCallback(async () => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      const api = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
      await fetch(`${api}/auth/logout`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => {});
    }
    // Clear everything
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem("zoogel_refresh_token");
    localStorage.removeItem(USER_KEY);
    // Clear all per-product flags
    Object.keys(localStorage)
      .filter(k => k.startsWith(PRODUCT_OUT_PREFIX))
      .forEach(k => localStorage.removeItem(k));
    setGlobalUser(null);
    setProductLoggedOut(false);
  }, []);

  const hasGlobalAuth = !!globalUser;
  // Logged in to THIS product = globally logged in AND no per-product logout flag
  const isLoggedIn = hasGlobalAuth && !productLoggedOut;
  const user = isLoggedIn ? globalUser : null;

  return { mounted, isLoggedIn, user, hasGlobalAuth, productLoggedOut, logoutFromProduct, loginToProduct, logoutGlobal };
}
