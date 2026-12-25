import type { MetadataRoute } from "next";
import { SITUS } from "@/data/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const alternates = { languages: { id: SITUS, ja: `${SITUS}/ja`, "x-default": SITUS } };
  return [{ url: SITUS, alternates }, { url: `${SITUS}/ja`, alternates }, { url: `${SITUS}/siswa` }];
}
