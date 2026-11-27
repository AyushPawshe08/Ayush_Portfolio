import BlogDiagram from "@/components/blog/BlogDiagram";
import Callout from "@/components/blog/Callout";
import CodeBlock from "@/components/blog/CodeBlock";

function InlineSegments({ segments }) {
  return segments.map((seg, i) => {
    switch (seg.type) {
      case "code":
        return (
          <code
            key={i}
            className="rounded border border-slate-200/80 dark:border-neutral-800 bg-slate-100/80 dark:bg-neutral-900 px-1.5 py-0.5 font-mono text-[13.5px] text-slate-800 dark:text-slate-200"
          >
            {seg.value}
          </code>
        );
      case "strong":
        return (
          <strong
            key={i}
            className="font-semibold text-slate-900 dark:text-slate-100"
          >
            {seg.value}
          </strong>
        );
      case "em":
        return (
          <em key={i} className="italic">
            {seg.value}
          </em>
        );
      case "link":
        return (
          <a
            key={i}
            href={seg.href}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-emerald-700 dark:text-emerald-400 underline decoration-emerald-500/40 underline-offset-4 hover:decoration-emerald-500 transition-colors"
          >
            {seg.label}
          </a>
        );
      default:
        return <span key={i}>{seg.value}</span>;
    }
  });
}

export default function BlogContent({ blocks }) {
  return (
    <div className="mt-8 space-y-5 text-[16px] sm:text-[17px] leading-[1.75] text-slate-700 dark:text-slate-300">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "heading":
            return (
              <h2
                key={index}
                className="pt-8 pb-1 text-[22px] sm:text-[25px] font-bold tracking-tight text-slate-900 dark:text-white border-t border-slate-100 dark:border-neutral-800/80"
              >
                {block.text}
              </h2>
            );
          case "paragraph":
            return (
              <p key={index}>
                <InlineSegments segments={block.content} />
              </p>
            );
          case "code":
            return (
              <CodeBlock
                key={index}
                code={block.code}
                language={block.language}
              />
            );
          case "callout":
            return (
              <Callout key={index} label={block.label}>
                {block.text}
              </Callout>
            );
          case "diagram":
            return <BlogDiagram key={index} type={block.variant} />;
          default:
            return null;
        }
      })}
    </div>
  );
}
