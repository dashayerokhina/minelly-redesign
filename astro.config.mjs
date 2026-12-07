import { defineConfig } from 'astro/config';

// Адресу задає збірка на GitHub Pages (.github/workflows/deploy.yml):
// SITE = https://<користувач>.github.io, BASE = /<назва-репозиторію>.
// Локально — корінь сайту. TODO: справжній домен промо-сайту, коли клієнт його дасть.
export default defineConfig({
  site: process.env.SITE || 'https://promo.minelly.com.ua',
  base: process.env.BASE || '/',
});
