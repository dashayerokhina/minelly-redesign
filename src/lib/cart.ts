// Демо-кошик прототипу: живе лише в localStorage браузера, нікуди не надсилається.

export type CatalogItem = {
  id: string;
  name: string;
  img: string;
  /** Варіанти пакування: «10 шт», «250 г» тощо, з ціною. */
  variants: { label: string; price: number }[];
  /** Для зерна/меленої — показуємо вибір помелу. */
  grindable?: boolean;
};

export type CartLine = {
  key: string;
  id: string;
  variant: number;
  qty: number;
  grind?: string;
};

export type CartState = { lines: CartLine[]; newClient: boolean };

export const GRINDS = ['Зерно', 'Турка', 'Чашка', 'Фільтр', 'Еспресо'];
/** Безкоштовна доставка від 2 одиниць кави. */
export const FREE_FROM = 2;

const KEY = 'minelly-demo-cart';
const EVENT = 'cart:change';

export function read(): CartState {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || '');
    if (s && Array.isArray(s.lines)) return { lines: s.lines, newClient: !!s.newClient };
  } catch {}
  return { lines: [], newClient: false };
}

export function write(state: CartState) {
  localStorage.setItem(KEY, JSON.stringify(state));
  window.dispatchEvent(new CustomEvent(EVENT));
}

export function onChange(fn: () => void) {
  window.addEventListener(EVENT, fn);
  // інша вкладка теж оновлює лічильник
  window.addEventListener('storage', (e) => e.key === KEY && fn());
}

export function add(item: CatalogItem, variant = 0) {
  const s = read();
  const grind = item.grindable ? GRINDS[0] : undefined;
  const key = `${item.id}:${variant}`;
  const line = s.lines.find((l) => l.key === key);
  if (line) line.qty += 1;
  else s.lines.push({ key, id: item.id, variant, qty: 1, grind });
  write(s);
}

export function update(key: string, patch: Partial<CartLine>) {
  const s = read();
  const line = s.lines.find((l) => l.key === key);
  if (!line) return;
  Object.assign(line, patch);
  s.lines = s.lines.filter((l) => l.qty > 0);
  write(s);
}

export function setNewClient(v: boolean) {
  const s = read();
  s.newClient = v;
  write(s);
}

export function clear() {
  write({ lines: [], newClient: false });
}

export function units(s: CartState) {
  return s.lines.reduce((n, l) => n + l.qty, 0);
}

export function total(s: CartState, catalog: Record<string, CatalogItem>) {
  return s.lines.reduce((sum, l) => sum + (catalog[l.id]?.variants[l.variant]?.price ?? 0) * l.qty, 0);
}

export function money(v: number) {
  return `${v.toLocaleString('uk-UA')} грн`;
}

export function catalog(): Record<string, CatalogItem> {
  const el = document.getElementById('cart-catalog');
  return el ? JSON.parse(el.textContent || '{}') : {};
}

export function esc(s: string) {
  return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
}
