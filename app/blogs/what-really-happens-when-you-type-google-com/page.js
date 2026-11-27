import BlogLayout from "@/components/blog/BlogLayout";
import BlogHeader from "@/components/blog/BlogHeader";
import BlogImage from "@/components/blog/BlogImage";
import BlogContent from "@/components/blog/BlogContent";
import BlogFooter from "@/components/blog/BlogFooter";
import { whatReallyHappensArticle as article } from "@/data/blogs/what-really-happens-internet";

const CANONICAL_PATH = `/blogs/${article.slug}`;

export const metadata = {
  title: article.title,
  description: article.description,
  alternates: { canonical: CANONICAL_PATH },
  openGraph: {
    type: "article",
    url: CANONICAL_PATH,
    title: article.title,
    description: article.description,
    publishedTime: article.publishedTime,
    authors: ["Ayush Pawshe"],
    tags: article.tags,
    images: [
      {
        url: article.coverImage,
        width: 880,
        height: 440,
        alt: article.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: article.title,
    description: article.description,
    images: [article.coverImage],
  },
};

export default function WhatReallyHappensBlogPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedTime,
    author: {
      "@type": "Person",
      name: "Ayush Pawshe",
    },
    keywords: article.tags.join(", "),
  };

  return (
    <BlogLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <BlogHeader
        title={article.title}
        date={article.date}
        readingTime={article.readingTime}
        tags={article.tags}
      />

      <BlogImage
        src={article.coverImage}
        alt="Journey of a web request from browser, DNS, router, internet, TLS shield, server, to HTML response"
      />

      <BlogContent blocks={article.blocks} />

      <BlogFooter mediumUrl={article.mediumUrl} />
    </BlogLayout>
  );
}
