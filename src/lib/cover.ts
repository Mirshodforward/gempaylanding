/**
 * Blog maqolasi muqovasi (1200×630 PNG) — og:image va maqola tepasidagi rasm.
 *
 * Satori JSX'siz ishlaydi: element daraxti oddiy obyektlar bilan quriladi.
 * Shrift (DejaVu Sans Bold) lotin, kirill va ‘ ’ « » belgilarini qoplaydi.
 * Ikonkalar `public/og/games/<kalit>.png` (256²) — o'z `src/assets/games` san'ati.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import satori from "satori";
import sharp from "sharp";
import { coverTitle, type CoverKey } from "./coverKey.ts";

export type CoverLocale = "uz" | "ru" | "en";

export type CoverInput = { title: string; key: CoverKey | null; locale: CoverLocale };

/** Muqovasi oq/och bo'lgan o'yinlar — orqasiga oq plita qo'yiladi
 *  (`scripts/build-assets.mjs` dagi `LIGHT_ART` bilan bir xil to'plam). */
const LIGHT_ART = new Set<CoverKey>(["mobile-legends", "asphalt-9", "bigo-live", "steam"]);

/** Matn ustuni kengligi: 1200 − 2×72 (chetlar) [− 220 (ikonka) − 48 (oraliq)]. */
const TEXT_W_FULL = 1056;
const TEXT_W_ICON = 788;

const ROOT = process.cwd();
let fontData: Promise<Buffer> | undefined;
const icons = new Map<CoverKey, Promise<string>>();

const loadFont = () =>
  (fontData ??= readFile(path.join(ROOT, "public/og/fonts/DejaVuSans-Bold.ttf")));

function loadIcon(key: CoverKey): Promise<string> {
  let p = icons.get(key);
  if (!p) {
    p = readFile(path.join(ROOT, "public/og/games", `${key}.png`)).then(
      (b) => `data:image/png;base64,${b.toString("base64")}`,
    );
    icons.set(key, p);
  }
  return p;
}

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown, extra: Record<string, unknown> = {}): Node => ({
  type,
  props: { ...extra, style, children },
});

function iconNode(src: string, light: boolean): Node {
  if (!light) {
    return h("img", { width: 220, height: 220, borderRadius: 44, flexShrink: 0 }, undefined, { src, width: 220, height: 220 });
  }
  // Oq san'at: oq yumaloq plita ustiga, atrofida bo'sh joy bilan.
  return h(
    "div",
    { display: "flex", alignItems: "center", justifyContent: "center", width: 220, height: 220, borderRadius: 44, background: "#ffffff", flexShrink: 0 },
    h("img", { width: 164, height: 164 }, undefined, { src, width: 164, height: 164 }),
  );
}

export async function renderCover({ title, key }: CoverInput): Promise<Buffer> {
  const [font, icon] = await Promise.all([loadFont(), key ? loadIcon(key) : null]);

  const tree = h(
    "div",
    {
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      width: "100%",
      height: "100%",
      boxSizing: "border-box",
      padding: 72,
      fontFamily: "DejaVu",
      backgroundColor: "#070A14",
      backgroundImage:
        "radial-gradient(circle at 100% 0%, rgba(124,92,255,0.55) 0%, rgba(124,92,255,0) 55%), radial-gradient(circle at 0% 100%, rgba(34,211,238,0.32) 0%, rgba(34,211,238,0) 50%)",
    },
    [
      h("div", { display: "flex", fontSize: 30, fontWeight: 700, color: "#ffffff" }, "GemPay"),
      h("div", { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 48 }, [
        // lineClamp satori'da faqat ichki block elementda ishlaydi.
        h(
          "div",
          // Aniq kenglik SHART: usiz flex bola matn kengligiga cho'ziladi va o'ralmaydi.
          { display: "flex", width: icon ? TEXT_W_ICON : TEXT_W_FULL },
          h("div", { display: "block", width: "100%", fontSize: 48, fontWeight: 700, lineHeight: 1.2, color: "#ffffff", lineClamp: 4 }, coverTitle(title)),
        ),
        icon ? iconNode(icon, LIGHT_ART.has(key!)) : null,
      ]),
      // Pastki aksent chiziq — brend gradienti.
      h("div", { display: "flex", flexShrink: 0, width: 160, height: 8, borderRadius: 4, backgroundImage: "linear-gradient(90deg, #7C5CFF, #22D3EE)" }),
    ],
  );

  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts: [{ name: "DejaVu", data: font, weight: 700, style: "normal" }],
  });
  return sharp(Buffer.from(svg)).png().toBuffer();
}
