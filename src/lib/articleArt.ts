/**
 * Maqola rasmi — sahifa boshidagi taxta, ro'yxatdagi kichik taxtacha va
 * ulashiladigan muqova (`cover.ts`) shu tartibda tanlanadi:
 *
 *   1. Maqolaga biriktirilgan yoki slug'ida tilga olingan o'yin
 *   2. Telegram Premium yoki Stars haqida → Telegram yulduzi
 *   3. Kalit so'zlarida aynan bitta o'yin bor → o'sha o'yin
 *   4. Qolgani (umumiy yo'riqnoma) → GemPay belgisi
 *
 * Katalogdagi o'yinning to'la taxta rasmi bor (`assets/panels`), katalogda yo'g'i
 * (Roblox, Standoff 2…) ikonasi bilan chiqadi.
 */
import type { ImageMetadata } from "astro";
import type { Article } from "../data/blog/types";
import { artKeyOf } from "./coverKey";
import { panelImage } from "./gameImages";
import stars from "../assets/telegram/stars.webp";
import premium from "../assets/telegram/premium.webp";
import mark from "../assets/brand/gempay-mark.png";

const icons = import.meta.glob<{ default: ImageMetadata }>("../assets/icons/*.png", { eager: true });

export type ArticleArt =
  /** Chetigacha to'la rasm; kesimi `panelCrop(slug)` dan olinadi */
  | { kind: "panel"; src: ImageMetadata; slug: string }
  /** Taxta o'rtasida turadi; `icon` — kvadrat ikona, burchagi yumaloqlanadi */
  | { kind: "mark"; src: ImageMetadata; icon?: boolean };

export function articleArt(article: Pick<Article, "slug" | "game"> & { keywords?: string[] }): ArticleArt {
  const key = article.game ?? artKeyOf(article.slug, article.keywords ?? []);

  if (key === "premium") return { kind: "mark", src: premium };
  if (key === "stars") return { kind: "mark", src: stars };

  if (key) {
    const panel = panelImage(key);
    if (panel) return { kind: "panel", src: panel, slug: key };
    const icon = icons[`../assets/icons/${key}.png`]?.default;
    if (icon) return { kind: "mark", src: icon, icon: true };
  }
  return { kind: "mark", src: mark };
}
