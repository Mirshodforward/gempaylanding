/**
 * GemPay do'konining haqiqiy ekranlari — iPhone 18 Pro Max korpusida.
 *
 * Fayl nomi: `<ekran>-<til>.webp`. Ekranlar uch tilda alohida olingan, shuning
 * uchun ruscha sahifada telefon ichi ham ruscha.
 *
 * O'yin paketlarining narxi rasmda ATAYLAB ko'rsatilmagan: u kursga bog'liq va
 * o'zgaradi (sabab — `data/games.ts` boshida).
 */
import type { ImageMetadata } from "astro";
import type { Locale } from "../data/site";

export type AppScreen = "bosh" | "id" | "nik" | "katta";

const modules = import.meta.glob<{ default: ImageMetadata }>("../assets/app/*.webp", { eager: true });

const BY_NAME: Record<string, ImageMetadata> = Object.fromEntries(
  Object.entries(modules).map(([path, mod]) => [path.split("/").pop()!.replace(/\.\w+$/, ""), mod.default]),
);

export const appScreen = (name: AppScreen, locale: Locale): ImageMetadata => BY_NAME[`${name}-${locale}`];
