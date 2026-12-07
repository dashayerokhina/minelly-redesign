import type { ImageMetadata } from 'astro';

const SHOP = 'https://minelly.com.ua';
const UTM = 'utm_source=promo&utm_medium=site&utm_campaign=home';

/** Посилання на сторінку інтернет-магазину з UTM-мітками промо-сайту. */
export function shop(path = '/', content?: string): string {
  const url = new URL(path, SHOP);
  url.search = UTM + (content ? `&utm_content=${encodeURIComponent(content)}` : '');
  return url.toString();
}

export function price(value: number | null): string {
  // 1596 → «1 596 грн» з нерозривними пробілами, щоб ціна не переносилась
  return value == null ? '[ЦІНА]' : `${value.toLocaleString('uk-UA')}\u00a0грн`;
}

// Пункти головного меню як на minelly.com.ua — спільні для шапки й липкої смуги.
export const NAV = [
  { label: 'Каталог', href: '/catalog' },
  { label: 'Акції', href: '/akciyi' },
  { label: 'Оплата та доставка', href: '/dostavka-i-oplata' },
  { label: 'Про нас', href: '/pro-nas' },
  { label: 'Виробництво', href: '/virobnictvo' },
  { label: 'Контакти', href: '/contacts' },
];

export const PHONE = '+380960888101';
export const PHONE_LABEL = '+38 096 0-888-101';

const images = import.meta.glob<{ default: ImageMetadata }>('../assets/products/*', { eager: true });

/** Знаходить пакшот у src/assets/products за назвою файлу з products.json. */
export function productImage(file: string): ImageMetadata {
  const hit = images[`../assets/products/${file}`];
  if (!hit) throw new Error(`Немає картинки src/assets/products/${file}`);
  return hit.default;
}
