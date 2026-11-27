import Image from "next/image";

export default function BlogHeader({ title, date, readingTime, tags }) {
  return (
    <header className="border-b border-slate-200/80 dark:border-neutral-800 pb-8">
      <h1 className="text-[28px] sm:text-[36px] font-bold tracking-tight leading-[1.2] text-slate-900 dark:text-white">
        {title}
      </h1>

      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13.5px] text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <Image
            src="/avatar.png"
            alt="Ayush Pawshe"
            width={24}
            height={24}
            className="rounded-full bg-black"
          />
          <span className="font-medium text-slate-800 dark:text-slate-200">
            Ayush Pawshe
          </span>
        </div>
        <span aria-hidden>·</span>
        <time dateTime={date}>{date}</time>
        <span aria-hidden>·</span>
        <span>{readingTime}</span>
      </div>

      {tags && tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-900 px-2.5 py-0.5 text-[12px] font-medium text-slate-600 dark:text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </header>
  );
}
