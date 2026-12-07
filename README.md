# Minelly — промо-сайт

Промо-лендинг для кави Minelly на Astro 7. Усі кнопки «Купити» ведуть у магазин minelly.com.ua з UTM-мітками (`src/lib/shop.ts`).

Бренд-контекст: `../minelly-brand-context.md`. Макет: https://claude.ai/artifact/HJKiDftYQVfWyxJtQJuaLS (дошка «Головна — редизайн»).

## Запуск

Node встановлений у `~/.local/node`, тому спершу:

```sh
export PATH=~/.local/node/bin:$PATH
npm install
npm run dev      # dev-сервер (Astro 7 запускає його у фоні; зупинити: npx astro dev stop)
npm run build    # статична збірка в dist/
```

## Структура

- `src/pages/index.astro` — головна, збирає секції.
- `src/components/` — секції: `Hero` (віяло пачок + рух за мишкою), `StickyBar` (липка смуга з навігацією й «Купити» після першого екрана), `Categories`, `Blends` (перемикач купажів), `Drips`, `Brew`, `About`, `Offer`, `Delivery`, `Footer`.
- `src/data/products.json` — товари, купажі, віяло в hero. Ціна `null` показується як «[ЦІНА]».
- `src/assets/products/` — пакшоти з minelly.com.ua (прозорі поля обрізані). Astro сам стискає їх у WebP.
- `src/styles/global.css` — кольори (токени), шрифти Unbounded + Onest (fontsource, з кирилицею), кнопки.

## Анімації

- Віяло в hero, поява заголовка й медалі — CSS keyframes; рух за мишкою — невеликий скрипт у `Hero.astro` (лише для миші).
- Віяло під час скролу — CSS scroll-driven animations (`animation-timeline`). Chrome, Edge, новий Safari. В інших браузерах і з `prefers-reduced-motion` віяло просто стоїть.
- Ілюстрації в «Як заварити дріп» — inline SVG з CSS-анімацією, вимикаються з `prefers-reduced-motion`.

## Логотипи мереж

`src/assets/retail/` — логотипи АТБ, Novus, Varus, Епіцентр, Rozetka з Wikimedia Commons. Це торгові марки відповідних компаній; перед запуском варто, щоб клієнт підтвердив, що може їх показувати (або дав офіційні файли від мереж).

## Що ще треба від клієнта

- Відео «Кава з Гостомеля» підтягується з minelly.com.ua/video — якщо клієнт перенесе файли, оновити VIDEO_HOST в About.astro.
- Ціни там, де стоїть `null` у `products.json`.
- Медаль за 2024 рік (заголовок «Дріп-кава року» 2024 і 2025) і медаль 2025 у більшому розмірі або SVG.
- Домен промо-сайту (`site` в `astro.config.mjs`), аналітика.

## Публікація демо (GitHub Pages)

- `npm run deploy` — збирає сайт з адресою https://dashayerokhina.github.io/minelly-redesign/ і викладає його в гілку `gh-pages`.
- Сайт закритий від індексації (`noindex`), у верхній смузі й футері — позначка «Концепт редизайну».
- Прев'ю для посилань — `public/og.png` (1200×630), знімок сторінки `/og`. Перезняти:
  `npm run build && npx astro preview`, потім
  `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --window-size=1200,630 --screenshot=public/og.png http://localhost:4321/og/`
