import { PageShell } from "@/components/layout/page-shell";
import { BlogPosts } from "@/components/sections/blog-posts";
import { Cases } from "@/components/sections/cases";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { GoogleReviews } from "@/components/sections/google-reviews";
import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { JsonLd } from "@/components/seo/json-ld";
import { buildJsonLdGraph } from "@/lib/schema";

export default function HomePage() {
  return (
    <PageShell>
      <JsonLd data={buildJsonLdGraph()} />
      <Hero />
      <Services />
      <Cases />
      <Process />
      <GoogleReviews />
      <Faq />
      <BlogPosts />
      <Contact />
    </PageShell>
  );
}
