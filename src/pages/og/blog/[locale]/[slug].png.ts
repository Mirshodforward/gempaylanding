/**
 * Maqola muqovasi — `/og/blog/<til>/<slug>.png` (1200×630).
 *
 * Faqat maqolada HAQIQIY tarkibi bor tillar uchun yaratiladi (`articlesFor`
 * bilan bir xil qoida) — sahifasi yo'q tilga rasm ham yo'q. `uz` ham aniq
 * segment bo'lib turadi, garchi o'zbekcha sahifalarda til prefiksi bo'lmasa-da.
 */
import type { APIRoute } from "astro";
import { ARTICLES, contentFor } from "../../../../data/blog";
import { artKeyOf, type ArtKey } from "../../../../lib/coverKey.ts";
import { renderCover, type CoverLocale } from "../../../../lib/cover";

const LOCALES: CoverLocale[] = ["uz", "ru", "en"];

export function getStaticPaths() {
  return ARTICLES.flatMap((article) =>
    LOCALES.filter((locale) => contentFor(article, locale)).map((locale) => ({
      params: { locale, slug: article.slug },
      props: { article },
    })),
  );
}

export const GET: APIRoute = async ({ params, props }) => {
  const locale = params.locale as CoverLocale;
  const { article } = props as { article: (typeof ARTICLES)[number] };
  const content = contentFor(article, locale) ?? contentFor(article, "uz")!;
  const png = await renderCover({
    title: content.title,
    key: (article.game as ArtKey | undefined) ?? artKeyOf(article.slug, article.keywords),
  });
  return new Response(png, { headers: { "Content-Type": "image/png" } });
};
