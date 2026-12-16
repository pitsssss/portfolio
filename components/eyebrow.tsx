export function Eyebrow({ children, reveal = true }: { children: string; reveal?: boolean }) {
  return (
    <p className="eyebrow" data-reveal={reveal ? "fade" : undefined}>
      <span className="eyebrow-dot" aria-hidden="true" />
      {children}
    </p>
  );
}
