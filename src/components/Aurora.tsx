/**
 * Soft blue aurora glow used behind the hero and section breaks. Purely
 * decorative; sits behind content with pointer-events disabled.
 */
export default function Aurora({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute -top-32 left-1/2 h-[60vh] w-[80vw] -translate-x-1/2 rounded-full bg-navy-glow/30 blur-[120px] animate-aurora" />
      <div className="absolute -top-10 right-0 h-[40vh] w-[40vw] rounded-full bg-accent/10 blur-[120px]" />
    </div>
  );
}
