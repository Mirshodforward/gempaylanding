/**
 * Ulashiladigan rasmlar (1200×630 PNG): maqola muqovasi va o'yin sahifasi rasmi.
 *
 * Saytdagi sahifa boshining kichik nusxasi: binafsha maydon, chapda sarlavha,
 * o'ngda bitta ochiq taxta va yonida yopiqlari. Shuning uchun Telegram'da
 * havola ochilgan rasm bilan sahifaning o'zi bir xil ko'rinadi.
 *
 * Ikki qavat: rasm va taxtalar — oddiy SVG (har kalit uchun bir marta chiziladi
 * va xotirada turadi), matn — satori. Russo One lotin va kirillni alohida
 * fayllarda beradi; unda yo'q belgi uchun zaxirada DejaVu turadi.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import satori from "satori";
import sharp from "sharp";
import { coverTitle, type ArtKey } from "./coverKey.ts";
import { panelCrop } from "./panelCrop.ts";

export type CoverLocale = "uz" | "ru" | "en";

export type CoverInput = { title: string; key: ArtKey | null };

export type ShareInput = {
  title: string;
  /** Sarlavha ostidagi qator */
  sub: string;
  /** Moviy taxtacha: yetkazish vaqti */
  eta: string;
  pay: string;
  key: ArtKey;
  /** Yopiq taxtalarda ko'rinadigan o'yinlar */
  others?: ArtKey[];
};

const W = 1200;
const H = 630;

/** 10° engashish — `--lean` bilan bir xil. Taxtaning pasti shuncha chapga suriladi. */
const SHIFT = Math.tan((10 * Math.PI) / 180) * H;

const VIOLET = "#5b21d0";
const DEEP = "#3c1396";
const SHUT = "#4a17b0";
const LAVENDER = "#dccbff";
const CYAN = "#7fd8ff";
const INK = "#16072f";

/** Taxtalar: yuqori chap burchagi va eni. Birinchisi ochiq. */
const OPEN = { x: 742, w: 304 };
const CLOSED = [
  { x: 1054, w: 78 },
  { x: 1140, w: 78 },
  { x: 1226, w: 120 },
];

const PAD = 64;
/** Matn ustuni taxtaning eng chapga chiqqan (pastki) burchagigacha */
const TEXT_W = Math.floor(OPEN.x - SHIFT - PAD - 26);

const ROOT = process.cwd();
const file = (...p: string[]) => path.join(ROOT, ...p);

/** To'la rasmi bor o'yinlar — `src/assets/panels`. Qolganining ikonasi bor. */
const PANELS = new Set<ArtKey>([
  "pubg-mobile",
  "mobile-legends",
  "magic-chess-go-go",
  "free-fire",
  "call-of-duty-mobile",
  "honor-of-kings",
  "delta-force",
  "asphalt-9",
  "bigo-live",
  "steam",
]);

const memo = <K, V>(fn: (k: K) => Promise<V>) => {
  const seen = new Map<K, Promise<V>>();
  return (k: K): Promise<V> => {
    let p = seen.get(k);
    if (!p) seen.set(k, (p = fn(k)));
    return p;
  };
};

const dataUri = (b: Buffer, type = "png") => `data:image/${type};base64,${b.toString("base64")}`;

const fonts = memo(async (_: "all") => {
  const load = (f: string) => readFile(file("public/og/fonts", f));
  const [latin, ext, cyrillic, dejavu] = await Promise.all([
    load("RussoOne-latin.woff"),
    load("RussoOne-latin-ext.woff"),
    load("RussoOne-cyrillic.woff"),
    load("DejaVuSans-Bold.ttf"),
  ]);
  return [
    { name: "RussoLatin", data: latin, weight: 400 as const, style: "normal" as const },
    { name: "RussoCyrillic", data: cyrillic, weight: 400 as const, style: "normal" as const },
    { name: "RussoExt", data: ext, weight: 400 as const, style: "normal" as const },
    { name: "DejaVu", data: dejavu, weight: 700 as const, style: "normal" as const },
  ];
});
const FAMILY = "RussoLatin, RussoCyrillic, RussoExt, DejaVu";

// ------------------------------------------------------------- taxtalar ---

const poly = ({ x, w }: { x: number; w: number }) =>
  `${x},0 ${x + w},0 ${x + w - SHIFT},${H} ${x - SHIFT},${H}`;

/** Kvadrat rasmni taxta ichiga `object-fit: cover` kabi joylaydi. */
async function panelLayer(key: ArtKey, slot: { x: number; w: number }, id: string, shut: boolean): Promise<string> {
  const { x: fx, y: fy, zoom = 1, fade = [0, 0], ink = 0 } = panelCrop(key);
  const size = Math.round(H * zoom);
  let img = sharp(file("src/assets/panels", `${key}.webp`)).resize(size, size);
  if (shut) {
    img = sharp(await img.png().toBuffer()).composite([
      {
        input: { create: { width: size, height: size, channels: 4, background: { r: 141, g: 98, b: 255, alpha: 0.86 } } },
        blend: "multiply",
      },
    ]);
  }
  const jpg = await img.flatten({ background: DEEP }).jpeg({ quality: 92 }).toBuffer();

  const left = slot.x - SHIFT;
  const box = slot.w + SHIFT;
  const x = left + ((box - size) * fx) / 100;
  const y = ((H - size) * fy) / 100;

  const [from, to] = shut ? [Math.max(ink, 4), Math.max(ink + 26, 70)] : fade;
  const tone = shut ? "#22084f" : DEEP;
  return `
    <clipPath id="c${id}"><polygon points="${poly(slot)}"/></clipPath>
    <linearGradient id="g${id}" x1="0" y1="1" x2="0" y2="0">
      <stop offset="${from}%" stop-color="${tone}"/><stop offset="${to}%" stop-color="${tone}" stop-opacity="0"/>
    </linearGradient>
    <g clip-path="url(#c${id})">
      <image href="${dataUri(jpg, "jpeg")}" x="${x}" y="${y}" width="${size}" height="${size}"/>
      ${to > 0 ? `<rect x="${left}" width="${box}" height="${H}" fill="url(#g${id})"/>` : ""}
    </g>`;
}

/** Shaffof belgi yoki kvadrat ikona — ochiq taxta o'rtasida. */
async function markLayer(key: ArtKey | null): Promise<string> {
  const cx = OPEN.x + (OPEN.w - SHIFT) / 2;
  const cy = H / 2;
  const icon = key !== null && key !== "stars" && key !== "premium";
  const src = icon
    ? file("src/assets/icons", `${key}.png`)
    : key
      ? file("src/assets/telegram", `${key}.webp`)
      : file("src/assets/brand/gempay-logo.png");
  const h = icon ? 216 : key ? 252 : 220;
  // Logo fayli kvadrat, atrofi bo'sh — chetlari kesib olinadi.
  const png = await sharp(await sharp(src).trim().png().toBuffer()).resize({ height: h }).png().toBuffer();
  const w = (await sharp(png).metadata()).width ?? h;
  const x = cx - w / 2;
  const y = cy - h / 2;
  return `
    <polygon points="${poly(OPEN)}" fill="${DEEP}"/>
    ${icon ? `<clipPath id="ci"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h * 0.21}"/></clipPath>` : ""}
    <image href="${dataUri(png)}" x="${x}" y="${y}" width="${w}" height="${h}"${icon ? ' clip-path="url(#ci)"' : ""}/>`;
}

const backdrop = memo(async (id: string) => {
  const [key, ...others] = id.split("|") as (ArtKey | "")[];
  const open = key && PANELS.has(key) ? await panelLayer(key, OPEN, "o", false) : await markLayer(key || null);
  const shut = await Promise.all(
    CLOSED.map((slot, i) =>
      others[i]
        ? panelLayer(others[i] as ArtKey, slot, `s${i}`, true)
        : `<polygon points="${poly(slot)}" fill="${SHUT}"/>`,
    ),
  );
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="${VIOLET}"/>${open}${shut.join("")}</svg>`;
  return sharp(Buffer.from(svg)).removeAlpha().png().toBuffer();
});

// ----------------------------------------------------------------- matn ---

type Node = { type: string; props: Record<string, unknown> };
const h = (
  type: string,
  style: Record<string, unknown>,
  children?: unknown,
  extra: Record<string, unknown> = {},
): Node => ({ type, props: { ...extra, style, children } });

const brandMark = memo(async (_: "mark") =>
  dataUri(await sharp(file("src/assets/brand/gempay-mark.png")).resize({ height: 116 }).png().toBuffer()),
);

const lockup = (mark: string) =>
  h("div", { display: "flex", alignItems: "center" }, [
    h("img", { width: 85, height: 58, marginLeft: -12 }, undefined, { src: mark, width: 85, height: 58 }),
    h("div", { display: "flex", marginLeft: 14, fontSize: 38, color: "#ffffff", transform: "skewX(-10deg)" }, "GemPay"),
  ]);

async function compose(key: string, tree: Node): Promise<Buffer> {
  const [bg, svg] = await Promise.all([
    backdrop(key),
    satori(tree as Parameters<typeof satori>[0], { width: W, height: H, fonts: await fonts("all") }),
  ]);
  // Palitrali PNG: ko'rinishi bir xil, hajmi uch barobar kichik.
  return sharp(bg)
    .composite([{ input: Buffer.from(svg) }])
    .png({ palette: true, quality: 92, effort: 4, dither: 0 })
    .toBuffer();
}

const column = (children: unknown[]) =>
  h(
    "div",
    {
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      width: "100%",
      height: "100%",
      boxSizing: "border-box",
      padding: `56px ${PAD}px 52px`,
      fontFamily: FAMILY,
    },
    children,
  );

/** Blog maqolasi muqovasi. */
export async function renderCover({ title, key }: CoverInput): Promise<Buffer> {
  const text = coverTitle(title);
  const size = text.length <= 38 ? 60 : text.length <= 58 ? 52 : text.length <= 78 ? 46 : 41;

  return compose(
    key ?? "",
    column([
      lockup(await brandMark("mark")),
      // Aniq kenglik SHART: usiz flex bola matn kengligiga cho'ziladi va o'ralmaydi.
      h(
        "div",
        { display: "flex", width: TEXT_W },
        h("div", { display: "block", width: "100%", fontSize: size, lineHeight: 1.16, color: "#ffffff", lineClamp: 6 }, text),
      ),
      h("div", { display: "flex", fontSize: 28, color: LAVENDER }, "gempay.uz"),
    ]),
  );
}

/** O'yin sahifasi va bosh sahifa rasmi (`npm run assets`). */
export async function renderShare({ title, sub, eta, pay, key, others = [] }: ShareInput): Promise<Buffer> {
  return compose(
    [key, ...others].join("|"),
    column([
      lockup(await brandMark("mark")),
      h("div", { display: "flex", flexDirection: "column", width: TEXT_W }, [
        h(
          "div",
          {
            display: "block",
            width: "100%",
            fontSize: title.length <= 14 ? 74 : title.length <= 20 ? 64 : 56,
            lineHeight: 1.08,
            color: "#ffffff",
            transform: "skewX(-10deg)",
            transformOrigin: "bottom left",
          },
          title,
        ),
        h("div", { display: "flex", marginTop: 22, fontSize: 32, lineHeight: 1.25, color: "#ffffff" }, sub),
      ]),
      h("div", { display: "flex", flexDirection: "column", alignItems: "flex-start" }, [
        h(
          "div",
          { display: "flex", padding: "8px 18px", marginLeft: 6, borderRadius: 6, background: CYAN, transform: "skewX(-10deg)" },
          h("div", { display: "flex", fontSize: 26, color: INK }, eta),
        ),
        h("div", { display: "flex", marginTop: 18, fontSize: 25, color: LAVENDER }, pay),
      ]),
    ]),
  );
}
