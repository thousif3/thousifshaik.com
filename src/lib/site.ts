import type { Metadata } from "next";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://thousifshaik.com";

/** Trim to a search-snippet length at a word boundary. */
export function clip(text: string, max = 155): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[.,;:]$/, "") + "…";
}

export const OG_IMAGE = "/og-image.jpg";

/** Per-page title, description, canonical and link-preview (Open Graph + Twitter) tags, so a shared
 *  /work/... or /resume/ link previews as that page rather than as the home page. */
export function pageMeta(opts: {
  path: string; // e.g. "/work/talon/"
  title: string; // page title before the "· Name" template
  description: string;
  siteName: string; // owner's name, appended by the title template
  type?: "article" | "profile" | "website";
}): Metadata {
  const full = `${opts.title} · ${opts.siteName}`;
  const images = [{ url: OG_IMAGE, width: 1200, height: 630, alt: `${opts.siteName}, portfolio` }];
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: opts.path },
    openGraph: { type: opts.type ?? "website", url: opts.path, siteName: opts.siteName, title: full, description: opts.description, images },
    twitter: { card: "summary_large_image", title: full, description: opts.description, images: [OG_IMAGE] },
  };
}
