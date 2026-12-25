/**
 * Statik asset generatori — `npm run assets`.
 *
 * Nima yasaydi:
 *   public/favicon.ico + favicon-*.png     brauzer yorlig'i
 *   public/apple-touch-icon.png            iOS bosh ekrani (shaffofsiz, majburiy)
 *   public/icon-192.png / icon-512.png     PWA manifest
 *   public/icon-maskable-512.png           Android adaptiv (safe-zone bilan)
 *   public/og/default.png                  bosh sahifa / blog uchun zaxira
 *   public/og/<slug>.png                   har o'yin uchun alohida OG (1200×630)
 *
 * NEGA build vaqtida emas, alohida skript: bu rasmlar deyarli o'zgarmaydi
 * (o'yin qo'shilganda yoki logo almashganda). Har buildda qayta chizish
 * Vercel'da bekorga ~20 soniya yeydi. Natija `public/` da git'da yotadi.
 *
 * Sahifa ICHIDAGI rasmlar bu yerda EMAS — ular `astro:assets` orqali
 * `src/assets/` dan import qilinadi va Astro ularni avtomatik webp/avif ga
 * o'giradi, kerakli o'lchamlarda va content-hash bilan.
 */

import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
// Node 22.18+ TypeScript faylni o'zi o'qiydi (turlar shunchaki olib tashlanadi).
import { renderShare } from "../src/lib/cover.ts";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "src", "assets");
const OUT = path.join(ROOT, "public");

/** Belgi ichidagi to'q binafsha — ikonaning burchaklari shu rangda to'ladi. */
const DEEP = "#12053a";

/** `src/data/games.ts` dan qo'lda ko'chirilgan minimal ro'yxat.
 *  (Skript sof Node — TS importi uchun bundler kerak bo'lardi.) */
const GAMES = [
  { slug: "pubg-mobile", title: "PUBG Mobile", unit: "UC", eta: 2 },
  { slug: "mobile-legends", title: "Mobile Legends", unit: "Olmos", eta: 1 },
  { slug: "magic-chess-go-go", title: "Magic Chess: Go\u00a0Go", unit: "Olmos", eta: 2 },
  { slug: "free-fire", title: "Free Fire", unit: "Olmos", eta: 2 },
  { slug: "call-of-duty-mobile", title: "Call of Duty: Mobile", unit: "CP", eta: 3 },
  { slug: "honor-of-kings", title: "Honor of Kings", unit: "Token", eta: 3 },
  { slug: "delta-force", title: "Delta Force", unit: "Delta Coins", eta: 5 },
  { slug: "asphalt-9", title: "Asphalt 9", unit: "Token", eta: 5 },
  { slug: "bigo-live", title: "Bigo Live", unit: "Olmos", eta: 3 },
  { slug: "steam", title: "Steam", unit: "Hamyonni", eta: 1 },
];

// --------------------------------------------------------------- ikonalar ---

/**
 * Kvadrat ikona: belgining o'rtasi — «GP» harflari va olmos — kattalashtirilgan.
 *
 * Belgi butunicha (olti burchak va atrofidagi uchqunlar bilan) qo'yilganda 16 px
 * da harflar 7 px bo'lib, o'qilmasdi. `side` — 1024 px li fayldan olinadigan
 * kvadrat tomoni: kichigi harflarni kattalashtiradi.
 */
async function makeIcon(size, { side = 456, round = true } = {}) {
  const crop = await sharp(path.join(SRC, "brand", "gempay-logo.png"))
    .extract({ left: 524 - side / 2, top: 454 - side / 2, width: side, height: side })
    .resize(size, size)
    .png()
    .toBuffer();
  const rect = (fill) =>
    Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
        <rect width="${size}" height="${size}" rx="${round ? size * 0.22 : 0}" fill="${fill}"/></svg>`,
    );
  return sharp(rect(DEEP))
    .composite([{ input: crop }, { input: rect("#fff"), blend: "dest-in" }])
    .png({ palette: size > 48, quality: 95, effort: 10 })
    .toBuffer();
}

async function buildIcons() {
  await mkdir(OUT, { recursive: true });

  // iOS burchakni o'zi kesadi va shaffoflikni qora qilib qo'yadi — to'la kvadrat.
  await writeFile(path.join(OUT, "apple-touch-icon.png"), await makeIcon(180, { round: false }));
  // Android maskable: harflar «xavfsiz doira» ichida qolishi uchun kesim kengroq.
  await writeFile(path.join(OUT, "icon-maskable-512.png"), await makeIcon(512, { side: 600, round: false }));

  for (const size of [16, 32, 48, 96, 192, 512]) {
    const name = size <= 96 ? `favicon-${size}x${size}.png` : `icon-${size}.png`;
    await writeFile(path.join(OUT, name), await makeIcon(size, { side: size <= 48 ? 420 : 456 }));
  }

  // ICO — bitta faylda 16/32/48. Sharp `.ico` yozmaydi, shuning uchun
  // qo'lda yig'amiz (PNG-in-ICO — barcha zamonaviy brauzerlar tushunadi).
  const sizes = [16, 32, 48];
  const pngs = await Promise.all(sizes.map((s) => makeIcon(s, { side: 420 })));
  const header = Buffer.alloc(6 + 16 * sizes.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(sizes.length, 4);
  let offset = header.length;
  sizes.forEach((s, i) => {
    const e = 6 + i * 16;
    header.writeUInt8(s, e);
    header.writeUInt8(s, e + 1);
    header.writeUInt8(0, e + 2);
    header.writeUInt8(0, e + 3);
    header.writeUInt16LE(1, e + 4);
    header.writeUInt16LE(32, e + 6);
    header.writeUInt32LE(pngs[i].length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += pngs[i].length;
  });
  await writeFile(path.join(OUT, "favicon.ico"), Buffer.concat([header, ...pngs]));

  console.log("✓ ikonalar: favicon.ico, favicon-*.png, apple-touch-icon.png, icon-{192,512}.png, icon-maskable-512.png");
}

// --------------------------------------------------------------- OG rasm ----

const PAY = "UzCard, HUMO, Click, Uzum Bank";

/**
 * O'yin sahifasi rasmi — sahifa boshining nusxasi: tanlangan o'yin ochiq,
 * katalogdagi keyingi uchtasi yonida yopiq turadi (`GamePage` dagi tartib).
 */
async function buildOg() {
  await mkdir(path.join(OUT, "og"), { recursive: true });

  await Promise.all(
    GAMES.map(async (g, i) => {
      const others = [1, 2, 3].map((n) => GAMES[(i + n) % GAMES.length].slug);
      const png = await renderShare({
        title: g.title,
        sub: `${g.unit} so'mda to'ldirish`,
        eta: `~${g.eta} daqiqa`,
        pay: PAY,
        key: g.slug,
        others,
      });
      await writeFile(path.join(OUT, "og", `${g.slug}.png`), png);
    }),
  );

  // Bosh sahifa, katalog, blog va qolgan sahifalar uchun
  const home = await renderShare({
    title: "O'yin hisobingizni so'mda to'ldiring",
    sub: "PUBG UC, Mobile Legends olmosi va yana 8 ta xizmat",
    eta: "O'rtacha 2 daqiqa",
    pay: PAY,
    key: "pubg-mobile",
    others: ["mobile-legends", "honor-of-kings", "free-fire"],
  });
  await writeFile(path.join(OUT, "og", "default.png"), home);

  console.log(`✓ OG rasmlar: ${GAMES.length + 1} ta (public/og/)`);
}

// ------------------------------------------------------------------ ishga ---

await buildIcons();
await buildOg();
console.log("✓ tayyor");
