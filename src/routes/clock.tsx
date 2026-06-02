import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { CosmicLayout } from "@/components/CosmicLayout";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/clock")({
  head: () => ({
    meta: [
      { title: "Timeless Resonance — Ethereal Whispers" },
      { name: "description", content: "Where every second becomes a century." },
      { property: "og:title", content: "Timeless Resonance" },
      { property: "og:description", content: "Time bends in your presence." },
    ],
  }),
  component: ClockPage,
});

function ClockPage() {
  const navigate = useNavigate();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const sec = now.getSeconds();
  const min = now.getMinutes();
  const hr = now.getHours() % 12;
  const secDeg = sec * 6;
  const minDeg = min * 6 + sec * 0.1;
  const hrDeg = hr * 30 + min * 0.5;

  const next = () => {
    gsap.to(wrapRef.current, {
      opacity: 0, scale: 0.95, filter: "blur(15px)", duration: 0.8, ease: "power2.in",
      onComplete: () => navigate({ to: "/scrapbook" }),
    });
  };

  return (
    <CosmicLayout>
      <div ref={wrapRef} className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center gap-16 px-6 py-16 lg:flex-row">
        {/* Clock */}
        <div className="relative flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96">
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "radial-gradient(circle, oklch(0.82 0.16 200 / 0.25), transparent 70%)",
              filter: "blur(30px)",
            }}
          />
          <div
            className="glass relative flex h-full w-full items-center justify-center rounded-full"
            style={{ boxShadow: "var(--shadow-cyan)" }}
          >
            {/* hour markers */}
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="absolute h-full w-full"
                style={{ transform: `rotate(${i * 30}deg)` }}
              >
                <div className="mx-auto mt-3 h-3 w-0.5 bg-[var(--cyan-glow)] opacity-80" />
              </div>
            ))}
            {/* hands */}
            <div
              className="absolute bottom-1/2 left-1/2 h-[28%] w-1 origin-bottom -translate-x-1/2 rounded-full bg-[var(--pink-glow)]"
              style={{ transform: `translateX(-50%) rotate(${hrDeg}deg)`, boxShadow: "var(--shadow-pink)" }}
            />
            <div
              className="absolute bottom-1/2 left-1/2 h-[38%] w-0.5 origin-bottom -translate-x-1/2 rounded-full bg-[var(--cyan-glow)]"
              style={{ transform: `translateX(-50%) rotate(${minDeg}deg)`, boxShadow: "var(--shadow-cyan)" }}
            />
            <div
              className="absolute bottom-1/2 left-1/2 h-[44%] w-px origin-bottom -translate-x-1/2 bg-[var(--gold-glow)]"
              style={{ transform: `translateX(-50%) rotate(${secDeg}deg)`, transition: "transform 0.4s cubic-bezier(.4,2,.6,1)" }}
            />
            <div className="absolute h-3 w-3 rounded-full bg-[var(--pink-glow)] shadow-[0_0_15px_var(--pink-glow)]" />
          </div>
        </div>

        {/* Quote */}
        <div className="glass max-w-md p-10 text-center lg:text-left">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-cyan-neon">Page Three</p>
          <h1 className="text-pink-neon mb-6 text-6xl">Timeless Resonance</h1>
          <p className="mb-10 text-lg italic leading-relaxed text-foreground/85">
            "Every second spent with you is a century of joy."
          </p>
          <button onClick={next} className="btn-pill">Final Reveal</button>
        </div>
      </div>
    </CosmicLayout>
  );
}
