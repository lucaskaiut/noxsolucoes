import Link from "next/link";
import { quietLinkClassName } from "@/components/ui/link-styles";
import type { BlogPost } from "@/modules/blog";

interface PostListProps {
  posts: BlogPost[];
  headingLevel?: "h2" | "h3";
}

export function PostList({ posts, headingLevel: Heading = "h2" }: PostListProps) {
  return (
    <ul className="-mx-4 space-y-1 sm:-mx-7">
      {posts.map((post) => (
        <li
          key={post.slug}
          className="grid gap-x-8 gap-y-2 rounded-3xl px-4 py-6 transition-colors hover:bg-wash sm:grid-cols-[9rem_1fr] sm:px-7"
        >
          <p className="text-sm leading-relaxed text-muted sm:pt-1">
            <time dateTime={post.published_at}>
              {new Date(post.published_at).toLocaleDateString("pt-BR", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </time>
            <span className="sm:block">
              <span className="sm:hidden">, </span>
              {post.reading_time} min de leitura
            </span>
          </p>
          <article>
            <Heading className="text-xl font-medium tracking-tight text-balance text-ink">
              <Link href={`/blog/${post.slug}`} className={quietLinkClassName}>
                {post.title}
              </Link>
            </Heading>
            <p className="mt-2 max-w-prose leading-relaxed">{post.excerpt}</p>
            {post.categories.length > 0 ? (
              <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                {post.categories.map((category) => (
                  <Link
                    key={category.slug}
                    href={`/blog/categoria/${category.slug}`}
                    className={quietLinkClassName}
                  >
                    {category.name}
                  </Link>
                ))}
              </p>
            ) : null}
          </article>
        </li>
      ))}
    </ul>
  );
}
