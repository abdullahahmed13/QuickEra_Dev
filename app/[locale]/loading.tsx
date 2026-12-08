export default function Loading() {
  return (
    <div className="fixed inset-0 z-[200] flex min-h-screen items-center justify-center bg-[#1f1e1e]">
      <div className="flex flex-col items-center gap-5" role="status" aria-live="polite">
        <img
          src="/images/brand/star-roots.svg"
          alt=""
          width={148}
          height={148}
          className="h-20 w-20 animate-spin [animation-duration:2.4s] [filter:invert(1)_drop-shadow(0_0_10px_rgba(255,255,255,0.55))]"
        />
        <span className="sr-only">Loading…</span>
      </div>
    </div>
  );
}
