export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only z-[100] rounded bg-volt px-4 py-2 font-mono text-xs tracking-widest text-ink uppercase focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
    >
      Skip to content
    </a>
  );
}
