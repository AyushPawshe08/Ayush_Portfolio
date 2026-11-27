import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";

export default function BlogFooter({ mediumUrl }) {
  return (
    <footer className="mt-14 border-t border-slate-200/80 dark:border-neutral-800 pt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <Link
        href="/blogs"
        className="inline-flex items-center gap-2 text-[14px] font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
      >
        <ArrowLeft size={15} />
        Back to all articles
      </Link>

      {mediumUrl && (
        <a
          href={mediumUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-[13.5px] text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
        >
          Originally published on Medium
          <ExternalLink size={13} />
        </a>
      )}
    </footer>
  );
}
