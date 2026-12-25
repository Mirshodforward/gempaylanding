/**
 * O'yin rasmlari — `src/assets/panels/` (880×880, burchaklari to'la).
 *
 * `src/assets/games/` dagi asl ikonalardan farqi: yumaloq burchaksiz, chetigacha
 * to'la rasm. Engashgan taxta rasmni qirqib ko'rsatadi, ikonaning yumaloq
 * burchagi u yerda oq uchburchak bo'lib chiqib qolardi.
 *
 * `import.meta.glob` + `eager: true` — ro'yxat build vaqtida hal bo'ladi,
 * brauzerga JS ketmaydi. O'lcham va formatni (`avif`/`webp`) Astro o'zi yasaydi.
 */
import type { ImageMetadata } from "astro";

const modules = import.meta.glob<{ default: ImageMetadata }>("../assets/panels/*.webp", {
  eager: true,
});

const BY_SLUG: Record<string, ImageMetadata> = Object.fromEntries(
  Object.entries(modules).map(([path, mod]) => [
    path.split("/").pop()!.replace(/\.\w+$/, ""),
    mod.default,
  ]),
);

export function panelImage(slug: string): ImageMetadata | undefined {
  return BY_SLUG[slug];
}
