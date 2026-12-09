import { siteConfig } from "@/config/site";

export const defaultTitle = `${siteConfig.name} – From idea to launch, handled for you`;

/** Default share image (public/og.jpg, 2816×1472). */
export const defaultOgImage = { src: "/og.jpg", width: 2816, height: 1472 };

/** "Pricing" → "Pricing | Vaxnori AI". No title → the default site title. */
export function pageTitle(title?: string) {
  return title ? `${title} | ${siteConfig.name}` : defaultTitle;
}

/** Absolute URL for a path, using the `site` from astro.config.mjs. */
export function absoluteUrl(path: string) {
  return new URL(path, `${siteConfig.url}/`).toString();
}
