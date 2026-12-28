import { serviceLinks } from "@/lib/service-pages";
import type { SitemapRoutesProvider, SitemapUrl } from "./contracts";

export class StaticRoutesProvider implements SitemapRoutesProvider {
  getRoutes(): Promise<SitemapUrl[]> {
    return Promise.resolve([
      { url: "/", changefreq: "monthly", priority: 1 },
      { url: "/solucoes/whatsapp-ia", changefreq: "monthly", priority: 0.9 },
      { url: "/solucoes/energia-solar", changefreq: "monthly", priority: 0.9 },
      ...serviceLinks.map<SitemapUrl>((service) => ({
        url: service.href,
        changefreq: "monthly",
        priority: 0.8,
      })),
      { url: "/politica-de-privacidade", changefreq: "yearly", priority: 0.2 },
    ]);
  }
}
