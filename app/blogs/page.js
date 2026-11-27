import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { blogPosts } from "@/data/blogs/posts";

export const metadata = {
  title: "Blogs",
  description:
    "Technical articles by Ayush Pawshe on backend engineering, networking, distributed systems, and AI/ML.",
  alternates: { canonical: "/blogs" },
  openGraph: {
    title: "Blogs | Ayush Pawshe",
    description:
      "Technical articles by Ayush Pawshe on backend engineering, networking, distributed systems, and AI/ML.",
    url: "/blogs",
  },
};

export default function BlogsPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-14">
      <SectionHeading>Blogs</SectionHeading>
      <p className="mt-3 text-[15px] text-slate-500 dark:text-slate-400">
        Writing about networking, backend systems, and how software works under the hood.
      </p>

      <div className="mt-10 divide-y divide-slate-100 dark:divide-neutral-800 border-t border-slate-100 dark:border-neutral-800">
        {blogPosts.map((post) => (
          <article
            key={post.slug}
            className="group flex flex-col gap-5 py-8 sm:flex-row sm:gap-8"
          >
            {post.coverImage && (
              <Link
                href={`/blogs/${post.slug}`}
                className="shrink-0 sm:w-[220px] lg:w-[260px]"
                tabIndex={-1}
                aria-hidden
              >
                <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-900 transition-all group-hover:border-slate-300 dark:group-hover:border-neutral-700 group-hover:shadow-md">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    unoptimized={post.coverImage.endsWith(".svg")}
                    sizes="(min-width: 640px) 260px, 100vw"
                    className="object-cover"
                  />
                </div>
              </Link>
            )}

            <div className="flex min-w-0 flex-1 flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-slate-500 dark:text-slate-400">
                <time dateTime={post.publishedTime}>{post.date}</time>
                <span aria-hidden>·</span>
                <span>{post.readingTime}</span>
              </div>

              <Link href={`/blogs/${post.slug}`}>
                <h3 className="mt-2 text-[20px] font-semibold leading-snug tracking-tight text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                  {post.title}
                </h3>
              </Link>

              <p className="mt-2 text-[14.5px] leading-relaxed text-slate-500 dark:text-slate-400">
                {post.description}
              </p>

              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-900 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-4">
                <Link
                  href={`/blogs/${post.slug}`}
                  className="group/btn inline-flex items-center gap-1.5 rounded-full bg-slate-900 dark:bg-slate-100 px-4 py-1.5 text-[13px] font-medium text-white dark:text-slate-900 hover:bg-slate-700 dark:hover:bg-slate-200 transition-colors"
                >
                  Read article
                  <ArrowRight
                    size={13}
                    className="transition-transform group-hover/btn:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
