import type { MetadataRoute } from "next";
import { SITUS } from "@/data/seo";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITUS}/sitemap.xml` };
}
