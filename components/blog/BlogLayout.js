import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function BlogLayout({ children }) {
  return (
    <main className="mx-auto max-w-[740px] px-6 py-14">
      <Link
        href="/blogs"
        className="inline-flex items-center gap-2 text-[14px] font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
      >
        <ArrowLeft size={15} />
        Back to blogs
      </Link>

      <article className="mt-8">{children}</article>
    </main>
  );
}
