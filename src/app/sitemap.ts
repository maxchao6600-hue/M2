import type { MetadataRoute } from "next";
import { LOCALES, SITEMAP_PATHS, absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return SITEMAP_PATHS.flatMap((path) =>
    LOCALES.map((locale) => ({
      url: absoluteUrl(locale, path),
      alternates: {
        languages: {
          en: absoluteUrl("en", path),
          "zh-Hans": absoluteUrl("zh", path),
          ms: absoluteUrl("ms", path),
          "x-default": absoluteUrl("en", path),
        },
      },
    })),
  );
}
