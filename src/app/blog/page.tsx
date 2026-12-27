import type { Metadata } from "next";
import { Pagination } from "@/components/blog/pagination";
import { PostList } from "@/components/blog/post-list";
import { PageShell } from "@/components/layout/page-shell";
import { Contact } from "@/components/sections/contact";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Container } from "@/components/ui/container";
import {
  ArticleMetadataBuilder,
  BlogRepository,
  JsonLdBuilder,
} from "@/modules/blog";

const metadataBuilder = new ArticleMetadataBuilder();

export const metadata: Metadata = metadataBuilder.buildListing();

async function getPosts(page: number) {
  try {
    const repository = new BlogRepository();
    return await repository.getPosts(page);
  } catch {
    return { posts: [], currentPage: 1, lastPage: 1, total: 0 };
  }
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page: pageParam } = await searchParams;
  const currentPage = Math.max(1, Number(pageParam) || 1);
  const { posts, lastPage } = await getPosts(currentPage);

  return (
    <PageShell>
      <JsonLd data={new JsonLdBuilder().buildListing(posts.slice(0, 10))} />
      <div className="pt-24 pb-16 sm:pt-28 sm:pb-20">
        <Container>
          <Breadcrumb current="Blog" />
          <h1 className="mt-10 text-4xl leading-[1.08] font-medium tracking-[-0.035em] text-ink sm:text-5xl">
            Blog
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">
            Artigos sobre custo, prazo, manutenção e escolhas técnicas no
            desenvolvimento de software.
          </p>
          <div className="mt-12">
            {posts.length === 0 ? (
              <p className="text-lg">Nenhum artigo publicado ainda.</p>
            ) : (
              <PostList posts={posts} />
            )}
            <Pagination
              basePath="/blog"
              currentPage={currentPage}
              lastPage={lastPage}
            />
          </div>
        </Container>
      </div>
      <Contact analyticsPayload={{ source: "blog_list" }} />
    </PageShell>
  );
}
