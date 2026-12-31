/** Splits text into masked words so GSAP can reveal each one physically. */
export function Split({ text, className = "" }: { text: string; className?: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className="mask-line">
          <span className={`mw inline-block will-change-transform ${className}`}>{w}&nbsp;</span>
        </span>
      ))}
    </>
  );
}

export function Arrow({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path
        d="M3 8h10m-4-4 4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p
      data-reveal
      className={`mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] ${dark ? "text-ink-muted" : "text-muted-foreground"}`}
    >
      <span className="h-px w-8 bg-primary" />
      {children}
    </p>
  );
}
