import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { CosmicLayout } from "@/components/CosmicLayout";
import gsap from "gsap";
import { useRef, useState } from "react";

export const Route = createFileRoute("/cake")({
  head: () => ({
    meta: [
      { title: "The Celebration — Ethereal Whispers" },
      { name: "description", content: "Make a wish among the stars." },
      { property: "og:title", content: "The Celebration" },
      { property: "og:description", content: "Blow out the candles, born of stardust." },
    ],
  }),
  component: CakePage,
});

function CakePage() {
  const navigate = useNavigate();
  const wrapRef = useRef<HTMLDivElement>(null);
  const flamesRef = useRef<HTMLDivElement>(null);
  const [blown, setBlown] = useState(false);

  const blow = () => {
    if (blown || !flamesRef.current) return;
    gsap.to(flamesRef.current.children, {
      opacity: 0,
      y: -40,
      scale: 0.2,
      duration: 0.9,
      stagger: 0.08,
      ease: "power2.out",
      onComplete: () => setBlown(true),
    });
  };

  const next = () => {
    gsap.to(wrapRef.current, {
      opacity: 0, scale: 1.05, filter: "blur(15px)", duration: 0.8, ease: "power2.in",
      onComplete: () => navigate({ to: "/letter" }),
    });
  };

  return (
    <CosmicLayout>
      <div ref={wrapRef} className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 py-16 text-center">
        <p className="mb-3 text-xs uppercase tracking-[0.4em] text-cyan-neon">Make A Wish</p>
        <h1 className="text-pink-neon mb-12 text-6xl sm:text-7xl">The Celebration</h1>

        <div className="glass relative w-full max-w-md p-12 pt-20" style={{ boxShadow: "var(--shadow-pink)" }}>
          {/* Candles */}
          <div ref={flamesRef} className="absolute left-1/2 top-4 flex -translate-x-1/2 gap-6">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex flex-col items-center">
                <div
                  className="flame-flicker h-6 w-3 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 70%, #fff 0%, var(--gold-glow) 30%, var(--pink-glow) 70%, transparent 100%)",
                    boxShadow: "0 0 20px var(--gold-glow), 0 0 40px var(--pink-glow)",
                    animationDelay: `${i * 0.1}s`,
                  }}
                />
                <div className="mt-1 h-12 w-1.5 bg-gradient-to-b from-[var(--pink-glow)] to-[oklch(0.5_0.15_350)]" />
              </div>
            ))}
          </div>

          {/* Cake tiers */}
          <div className="relative mx-auto mt-8 flex flex-col items-center">
            <div
              className="h-16 w-40 rounded-t-md"
              style={{
                background: "linear-gradient(180deg, oklch(0.85 0.12 350), oklch(0.6 0.18 340))",
                boxShadow: "0 0 20px oklch(0.78 0.2 350 / 0.5), inset 0 -8px 0 oklch(0.5 0.18 340)",
              }}
            />
            <div
              className="h-20 w-56"
              style={{
                background: "linear-gradient(180deg, oklch(0.78 0.16 200), oklch(0.5 0.18 220))",
                boxShadow: "0 0 25px oklch(0.82 0.16 200 / 0.5), inset 0 -10px 0 oklch(0.4 0.15 230)",
              }}
            />
            <div
              className="h-24 w-72 rounded-b-md"
              style={{
                background: "linear-gradient(180deg, oklch(0.85 0.16 90), oklch(0.55 0.16 60))",
                boxShadow: "0 10px 40px oklch(0 0 0 / 0.6), inset 0 -10px 0 oklch(0.45 0.15 60)",
              }}
            />
          </div>

          {!blown ? (
            <button onClick={blow} className="btn-pill mt-10">Blow</button>
          ) : (
            <button onClick={next} className="btn-pill btn-pill-pink mt-10 animate-pulse">
              Sweet Surprise
            </button>
          )}
        </div>

        <p className="mt-8 max-w-sm text-sm italic text-foreground/70">
          {blown
            ? "The wish has taken flight into the cosmos…"
            : "Close your eyes. Make a wish. Then blow."}
        </p>
      </div>
    </CosmicLayout>
  );
}
