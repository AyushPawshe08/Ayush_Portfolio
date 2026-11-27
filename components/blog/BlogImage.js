import Image from "next/image";

export default function BlogImage({ src, alt, caption }) {
  return (
    <figure className="my-8">
      <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-900">
        <Image
          src={src}
          alt={alt}
          width={880}
          height={440}
          unoptimized={src.endsWith(".svg")}
          className="h-auto w-full object-cover"
          priority
        />
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-center text-[13px] text-slate-500 dark:text-slate-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
