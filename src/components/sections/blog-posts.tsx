import Link from "next/link";
import { PostList } from "@/components/blog/post-list";
import { textLinkClassName } from "@/components/ui/link-styles";
import { Section } from "@/components/ui/section";
import { BlogRepository, type BlogPost } from "@/modules/blog";

async function getLatestPosts(): Promise<BlogPost[]> {
  try {
    return await new BlogRepository().getFeaturedPosts(3);
  } catch (error) {
    console.error("[BlogPosts] CMS indisponível, seção omitida:", error);
    return [];
  }
}

/** Não renderiza nada se o CMS falhar: a home não pode cair junto. */
export async function BlogPosts() {
  const posts = await getLatestPosts();

  if (posts.length === 0) return null;

  return (
    <Section
      id="blog"
      headingId="blog-heading"
      title="No blog"
      description={
        <Link href="/blog" className={textLinkClassName}>
          Ver todos os artigos
        </Link>
      }
    >
      <PostList posts={posts} headingLevel="h3" />
    </Section>
  );
}
