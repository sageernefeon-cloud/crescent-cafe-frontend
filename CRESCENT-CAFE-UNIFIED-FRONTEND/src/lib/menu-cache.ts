import type { MenuCategory } from "@/lib/types";

/**
 * Remembers the last menu the server sent, so the next visit (and every Android app start) shows the menu
 * instantly while the fresh copy loads in the background ("stale-while-revalidate").
 * The menu is public data, so nothing private is stored. Prices and availability are always re-checked by the server when ordering.
 */
const KEY = "cc_menu_cache_v1";
const MAX_AGE_MS = 24 * 60 * 60 * 1000;

type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;

function browserStorage(): StorageLike | null {
  try { return typeof window === "undefined" ? null : window.localStorage; } catch { return null; }
}

export function readMenuCache(storage: StorageLike | null = browserStorage(), now: number = Date.now()): MenuCategory[] | null {
  try {
    const raw = storage?.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { at?: unknown; categories?: unknown };
    if (typeof parsed.at !== "number" || !Array.isArray(parsed.categories) || parsed.categories.length === 0) return null;
    if (now - parsed.at > MAX_AGE_MS || parsed.at > now + 60_000) return null;
    return parsed.categories as MenuCategory[];
  } catch { return null; }
}

export function writeMenuCache(categories: MenuCategory[], storage: StorageLike | null = browserStorage(), now: number = Date.now()): void {
  try {
    if (!storage) return;
    if (!categories.length) { storage.removeItem(KEY); return; }
    storage.setItem(KEY, JSON.stringify({ at: now, categories }));
  } catch { /* storage full or blocked: the menu simply loads from the network next time */ }
}
