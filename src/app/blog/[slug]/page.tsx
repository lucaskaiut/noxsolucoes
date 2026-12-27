import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AnalyticsEvent } from "@/analytics";
import { TrackEvent } from "@/components/analytics/track-event";
import { extractHeadings } from "@/components/blog/extract-headings";
import {
  TableOfContentsDesktop,
  TableOfContentsMobile,
} from "@/components/blog/table-of-contents";
import { PageShell } from "@/components/layout/page-shell";
import { Contact } from "@/components/sections/contact";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Container } from "@/components/ui/container";
import { quietLinkClassName, textLinkClassName } from "@/components/ui/link-styles";
import { site } from "@/lib/site";
import {
  ArticleMetadataBuilder,
  BlogRepository,
  JsonLdBuilder,
} from "@/modules/blog";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  try {
    const { slug } = await params;
    const repository = new BlogRepository();
    const post = await repository.getPostBySlug(slug);

    if (!post) {
      return {};
    }

    const metadataBuilder = new ArticleMetadataBuilder();
    return metadataBuilder.build(post);
  } catch {
    return {};
  }
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;

  let post;
  const repository = new BlogRepository();
  try {
    post = await repository.getPostBySlug(slug);
  } catch (error) {
    console.error("Failed to fetch post:", error);
  }

  if (!post) {
    notFound();
  }

  let adjacentPosts: { prev: typeof post | null; next: typeof post | null } = {
    prev: null,
    next: null,
  };
  try {
    adjacentPosts = await repository.getAdjacentPosts(slug);
  } catch (error) {
    console.error("Failed to fetch adjacent posts:", error);
  }

  const headings = extractHeadings(post.content);

  const category = post.categories[0];

  return (
    <PageShell>
      <JsonLd data={new JsonLdBuilder().build(post)} />
      <TrackEvent
        event={AnalyticsEvent.VIEW_POST}
        payload={{
          postId: String(post.id),
          slug: post.slug,
          title: post.title,
          category: category?.name ?? "",
        }}
      />
      <article className="pt-24 pb-16 sm:pt-28 sm:pb-20">
        <Container>
          <Breadcrumb
            items={[
              { label: "Blog", href: "/blog" },
              ...(category
                ? [
                    {
                      label: category.name,
                      href: `/blog/categoria/${category.slug}`,
                    },
                  ]
                : []),
            ]}
            current={post.title}
          />

          <div className="mt-10 flex gap-12 lg:justify-between">
            <div className="min-w-0 flex-1 lg:max-w-2xl">
              <h1 className="text-4xl leading-[1.1] font-semibold tracking-tight text-balance text-ink sm:text-5xl">
                {post.title}
              </h1>
              {post.excerpt ? (
                <p className="mt-5 text-xl leading-relaxed">{post.excerpt}</p>
              ) : null}
              <p className="mt-6 text-sm leading-relaxed text-muted">
                Por {post.author}, em{" "}
                <time dateTime={post.published_at}>
                  {new Date(post.published_at).toLocaleDateString("pt-BR", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </time>
                . {post.reading_time} min de leitura.{" "}
                <a
                  href={getChatGptTldrUrl(post.title, post.slug)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-ink"
                >
                  Resumir no ChatGPT
                </a>
              </p>

              {post.featured_image ? (
                <Image
                  src={post.featured_image}
                  alt=""
                  width={1200}
                  height={630}
                  preload
                  className="mt-10 w-full rounded"
                  sizes="(max-width: 1024px) 100vw, 672px"
                />
              ) : null}

              <TableOfContentsMobile headings={headings} />

              <div
                className="blog-content mt-10"
                dangerouslySetInnerHTML={{
                  __html: sanitizeHtml(stripLeadingTitle(post.content)),
                }}
              />

              {adjacentPosts.prev || adjacentPosts.next ? (
                <nav
                  aria-label="Navegação entre artigos"
                  className="mt-14 space-y-4 border-t border-line pt-8"
                >
                  {adjacentPosts.prev ? (
                    <p>
                      <span className="block text-sm text-muted">Anterior</span>
                      <Link
                        href={`/blog/${adjacentPosts.prev.slug}`}
                        className={`text-lg font-medium text-ink ${quietLinkClassName}`}
                      >
                        {adjacentPosts.prev.title}
                      </Link>
                    </p>
                  ) : null}
                  {adjacentPosts.next ? (
                    <p>
                      <span className="block text-sm text-muted">Próximo</span>
                      <Link
                        href={`/blog/${adjacentPosts.next.slug}`}
                        className={`text-lg font-medium text-ink ${quietLinkClassName}`}
                      >
                        {adjacentPosts.next.title}
                      </Link>
                    </p>
                  ) : null}
                </nav>
              ) : null}

              <p className="mt-10 border-t border-line pt-8 leading-relaxed">
                {site.description}{" "}
                <Link href="/cases" className={textLinkClassName}>
                  Veja os cases
                </Link>
              </p>
            </div>

            <aside className="hidden w-60 shrink-0 lg:block">
              <div className="sticky top-24">
                <TableOfContentsDesktop headings={headings} />
              </div>
            </aside>
          </div>
        </Container>
      </article>

      <Contact analyticsPayload={{ source: "blog", postSlug: post.slug }} />
    </PageShell>
  );
}

function getChatGptTldrUrl(title: string, slug: string): string {
  const postUrl = `${site.url}/blog/${slug}`;
  const prompt = `Leia o artigo abaixo e gere um resumo objetivo.

URL: ${postUrl}

Requisitos:
- Explique o tema em linguagem simples.
- Liste os principais pontos em tópicos.
- Destaque conclusões importantes.
- Informe para quem o artigo é indicado.
- Gere um TL;DR de no máximo 5 linhas.`;

  return `https://chatgpt.com/?q=${encodeURIComponent(prompt)}`;
}

/** O CMS repete o título como <h1> no início do conteúdo; a página já o exibe. */
function stripLeadingTitle(html: string): string {
  return html ? html.replace(/^\s*<h1\b[^>]*>[\s\S]*?<\/h1>/i, "") : "";
}

function sanitizeHtml(html: string): string {
  if (!html) return "";

  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/on\w+\s*=\s*"[^"]*"/gi, "")
    .replace(/on\w+\s*=\s*'[^']*'/gi, "")
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, "")
    .replace(/javascript\s*:/gi, "blocked:");
}
