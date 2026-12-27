import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Pagination } from "@/components/blog/pagination";
import { PostList } from "@/components/blog/post-list";
import { PageShell } from "@/components/layout/page-shell";
import { Contact } from "@/components/sections/contact";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";
import { BlogRepository, JsonLdBuilder } from "@/modules/blog";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  try {
    const { slug } = await params;
    const repository = new BlogRepository();
    const categories = await repository.getCategories();
    const category = categories.find((c) => c.slug === slug);

    const title = category
      ? `Categoria: ${category.name} | Blog da Nox`
      : "Categoria | Blog da Nox";

    return {
      title,
      description: `Artigos sobre ${category?.name ?? slug} no blog da Nox, software house de Curitiba.`,
      alternates: {
        canonical: `/blog/categoria/${slug}`,
      },
      openGraph: {
        type: "website",
        locale: "pt_BR",
        url: `${site.url}/blog/categoria/${slug}`,
        siteName: site.name,
        title,
      },
      twitter: {
        card: "summary_large_image",
        title,
      },
      robots: {
        index: true,
        follow: true,
      },
    };
  } catch {
    return {};
  }
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { slug } = await params;
  const { page: pageParam } = await searchParams;
  const currentPage = Math.max(1, Number(pageParam) || 1);

  let posts: Awaited<ReturnType<BlogRepository["getPostsByCategory"]>> = {
    posts: [],
    currentPage: 1,
    lastPage: 1,
    total: 0,
  };
  let categoryName = slug;

  try {
    const repository = new BlogRepository();
    posts = await repository.getPostsByCategory(slug, currentPage);

    if (posts.posts.length > 0 && posts.posts[0].categories.length > 0) {
      const matchCat = posts.posts[0].categories.find(
        (c) => c.slug === slug,
      );
      if (matchCat) {
        categoryName = matchCat.name;
      }
    }
  } catch {
    notFound();
  }

  return (
    <PageShell>
      <JsonLd data={new JsonLdBuilder().buildCategoryPage(categoryName, slug)} />
      <div className="pt-24 pb-16 sm:pt-28 sm:pb-20">
        <Container>
          <Breadcrumb
            items={[{ label: "Blog", href: "/blog" }]}
            current={categoryName}
          />
          <h1 className="mt-10 max-w-3xl text-4xl leading-[1.08] font-medium tracking-[-0.035em] text-balance text-ink sm:text-5xl">
            {categoryName}
          </h1>
          <div className="mt-12">
            {posts.posts.length === 0 ? (
              <p className="text-lg">Nenhum artigo nesta categoria.</p>
            ) : (
              <PostList posts={posts.posts} />
            )}
            <Pagination
              basePath={`/blog/categoria/${slug}`}
              currentPage={posts.currentPage}
              lastPage={posts.lastPage}
            />
          </div>
        </Container>
      </div>
      <Contact
        analyticsPayload={{ source: "blog_category", categorySlug: slug }}
      />
    </PageShell>
  );
}
