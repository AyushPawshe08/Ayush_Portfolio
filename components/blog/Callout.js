export default function Callout({ children, label }) {
  return (
    <div className="my-6 rounded-lg border border-emerald-200/80 dark:border-emerald-900/50 bg-emerald-50/50 dark:bg-emerald-950/20 px-5 py-4 text-center">
      {label && (
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          {label}
        </p>
      )}
      <div className="font-mono text-[15px] sm:text-[16px] font-semibold text-slate-900 dark:text-slate-100">
        {children}
      </div>
    </div>
  );
}
