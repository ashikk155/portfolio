import type { MetadataRoute } from "next";
import { profile } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/projects/apds", "/projects/wecare"].map((path) => ({ url: `${profile.url}${path}` }));
}
