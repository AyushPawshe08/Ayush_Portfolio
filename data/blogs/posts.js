export const blogPosts = [
  {
    slug: "what-really-happens-when-you-type-google-com",
    title: "What Really Happens When You Type google.com and Press Enter",
    description:
      "A practical journey through DNS, routing, TCP, TLS, HTTP, packets, and what really happens when you open a website.",
    date: "Nov 24, 2026",
    publishedTime: "2026-11-23T19:25:56Z",
    readingTime: "6 min read",
    tags: ["Networking", "Backend", "Web", "Software Engineering"],
    coverImage: "/blogs/networking/cover.svg",
    mediumUrl:
      "https://medium.com/@ayushpawshedev/what-really-happens-when-you-type-google-com-and-press-enter-9814bce9b7dc",
  },
];

export function getBlogPostBySlug(slug) {
  return blogPosts.find((post) => post.slug === slug);
}
