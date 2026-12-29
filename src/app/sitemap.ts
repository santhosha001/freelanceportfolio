import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";

const ROUTES = ["", "/about", "/skills", "/works", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({ url: `${SITE_CONFIG.siteUrl}${route}` }));
}
