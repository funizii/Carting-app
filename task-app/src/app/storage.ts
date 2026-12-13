import type { CartState } from '../types/cart';

const STORAGE_KEY = 'cart';

const isCartState = (value: unknown): value is CartState => {
  if (typeof value !== 'object' || value === null) return false;
  const items = (value as { items?: unknown }).items;
  return Array.isArray(items);
};

export const loadCart = (): CartState | undefined => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return undefined;

    const parsed: unknown = JSON.parse(raw);
    return isCartState(parsed) ? parsed : undefined;
  } catch {
    return undefined;
  }
};

export const saveCart = (state: CartState): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage can be full or blocked; the app should keep working
  }
};