import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { findMenuItem, isAvailable } from "@/content/menu";
import { priceValue, type OrderLine } from "@/lib/helpers";

/**
 * The "request list" — a persistent, no-payment basket.
 * Adding an item from the menu opens the request drawer; the custom-order form
 * reads the same list so nothing a guest picked gets lost on the way.
 */
interface OrderValue {
  lines: OrderLine[];
  count: number;
  estimate: number;
  addItem: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  removeItem: (id: string) => void;
  clear: () => void;
  isOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
}

const OrderContext = createContext<OrderValue | null>(null);
const STORAGE_KEY = "miras-request-v1";
const MAX_QTY = 99;

function loadLines(): OrderLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.flatMap((entry) => {
      if (typeof entry !== "object" || entry === null) return [];
      const { id, qty } = entry as { id?: unknown; qty?: unknown };
      if (typeof id !== "string" || typeof qty !== "number" || qty <= 0) return [];
      const item = findMenuItem(id);
      if (!item || !isAvailable(item)) return [];
      return [{ id, qty: Math.min(Math.floor(qty), MAX_QTY) }];
    });
  } catch {
    return [];
  }
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<OrderLine[]>(() =>
    typeof window === "undefined" ? [] : loadLines(),
  );
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* storage may be unavailable (private mode); the request still works in-session */
    }
  }, [lines]);

  const addItem = useCallback((id: string) => {
    const item = findMenuItem(id);
    if (!item || !isAvailable(item) || item.cta === "inquiry") return;
    setLines((previous) => {
      const existing = previous.find((line) => line.id === id);
      if (existing) {
        return previous.map((line) =>
          line.id === id ? { ...line, qty: Math.min(line.qty + 1, MAX_QTY) } : line,
        );
      }
      return [...previous, { id, qty: 1 }];
    });
    setIsOpen(true);
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setLines((previous) =>
      qty < 1
        ? previous.filter((line) => line.id !== id)
        : previous.map((line) =>
            line.id === id ? { ...line, qty: Math.min(Math.floor(qty), MAX_QTY) } : line,
          ),
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setLines((previous) => previous.filter((line) => line.id !== id));
  }, []);

  const clear = useCallback(() => setLines([]), []);
  const openDrawer = useCallback(() => setIsOpen(true), []);
  const closeDrawer = useCallback(() => setIsOpen(false), []);

  const { count, estimate } = useMemo(() => {
    let items = 0;
    let total = 0;
    for (const line of lines) {
      const item = findMenuItem(line.id);
      if (!item || !isAvailable(item)) continue;
      items += line.qty;
      total += priceValue(item.price) * line.qty;
    }
    return { count: items, estimate: total };
  }, [lines]);

  const value = useMemo<OrderValue>(
    () => ({
      lines,
      count,
      estimate,
      addItem,
      setQty,
      removeItem,
      clear,
      isOpen,
      openDrawer,
      closeDrawer,
    }),
    [lines, count, estimate, addItem, setQty, removeItem, clear, isOpen, openDrawer, closeDrawer],
  );

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder(): OrderValue {
  const value = useContext(OrderContext);
  if (!value) throw new Error("useOrder must be used inside <OrderProvider>.");
  return value;
}
