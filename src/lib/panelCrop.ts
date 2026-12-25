/**
 * O'yin rasmining taxta ichidagi kesimi: qaysi joyi ko'rinadi, qayeri bo'yaladi.
 *
 * O'yin ikonalarida logotip yozuvi bor («PLAYERUNKNOWN'S», «CALL OF DUTY»).
 * Taxta tor bo'lgani uchun yozuv o'rtasidan kesilib qolardi, shuning uchun har
 * o'yinga alohida qiymat berilgan: rasm shunday suriladi va kattalashadiki,
 * yozuv yo chetda qoladi, yo binafsha so'nish ostiga tushadi.
 *
 * Faqat raqamlar, `import.meta` yo'q — jadvalni sahifalar ham, muqova chizuvchi
 * `cover.ts` va `scripts/build-assets.mjs` ham ishlatadi.
 */

type Crop = {
  /** Qahramon yuzi yoki belgi turgan nuqta, foizda (`object-position`) */
  x: number;
  y: number;
  /** Tik taxta: rasm bo'yi taxta bo'yidan necha barobar baland */
  zoom?: number;
  /** Yotiq taxtacha (katalog, ro'yxat): xuddi shu nisbat */
  tile?: number;
  /** Ochiq tik taxtada pastdan so'nish: [to'la bo'yalgan qism, tugash joyi], foizda */
  fade?: [number, number];
  /** Yopiq tik taxtada bo'yaladigan qism, foizda */
  ink?: number;
  /** Blogdagi keng tasma uchun `y` */
  wideY?: number;
};

const CROPS: Record<string, Crop> = {
  "pubg-mobile": { x: 44, y: 0, tile: 1.6, fade: [38, 60], ink: 38, wideY: 6 },
  "mobile-legends": { x: 32, y: 6, tile: 1.55, fade: [31, 56], ink: 31, wideY: 26 },
  "magic-chess-go-go": { x: 56, y: 40, fade: [8, 38] },
  "free-fire": { x: 4, y: 30, fade: [2, 22], wideY: 24 },
  "call-of-duty-mobile": { x: 54, y: 0, zoom: 1.3, tile: 2.15, fade: [39, 50], ink: 41, wideY: 0 },
  "honor-of-kings": { x: 38, y: 30, fade: [16, 50] },
  "delta-force": { x: 48, y: 30, fade: [22, 52], ink: 22 },
  "asphalt-9": { x: 44, y: 100, zoom: 1.26, tile: 1.35 },
  "bigo-live": { x: 64, y: 20, wideY: 24 },
  steam: { x: 78, y: 30, wideY: 50 },
};

const DEFAULT: Crop = { x: 50, y: 30 };

export const panelCrop = (slug: string): Crop => CROPS[slug] ?? DEFAULT;

/** `.art` sinfi uchun CSS o'zgaruvchilari (`styles/base.css`). */
export function artVars(slug: string): string {
  const { x, y, zoom = 1, tile = 1 } = panelCrop(slug);
  return `--ax:${x}%;--ay:${y}%;--ay-n:${y / 100};--tall:${zoom};--tile:${tile}`;
}

export const panelFocusWide = (slug: string): string => `50% ${panelCrop(slug).wideY ?? 34}%`;
