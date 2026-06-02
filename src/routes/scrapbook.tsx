import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { CosmicLayout } from "@/components/CosmicLayout";
import gsap from "gsap";
import { useRef } from "react";

export const Route = createFileRoute("/scrapbook")({
  head: () => ({
    meta: [
      { title: "Visual Memories — Ethereal Whispers" },
      { name: "description", content: "A scrapbook of cosmic moments." },
      { property: "og:title", content: "Visual Memories" },
      { property: "og:description", content: "Frozen frames of forever." },
    ],
  }),
  component: ScrapbookPage,
});

const memories = [
  { caption: "The first glance — a supernova in slow motion.", hue: 320 },
  { caption: "Laughter under a borrowed moon.", hue: 220 },
  { caption: "Quiet hands, loud hearts.", hue: 280 },
  { caption: "Dancing in the rain of stardust.", hue: 340 },
  { caption: "A whispered promise at dawn.", hue: 200 },
  { caption: "Forever began on a Tuesday.", hue: 30 },
];

function ScrapbookPage() {
  const navigate = useNavigate();
  const wrapRef = useRef<HTMLDivElement>(null);

  const next = () => {
    gsap.to(wrapRef.current, {
      opacity: 0, x: -50, filter: "blur(15px)", duration: 0.8, ease: "power2.in",
      onComplete: () => navigate({ to: "/cake" }),
    });
  };

  return (
    <CosmicLayout>
      <div ref={wrapRef} className="min-h-screen px-6 py-20">
        <header className="mx-auto mb-12 max-w-4xl text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.4em] text-cyan-neon">Scrapbook</p>
          <h1 className="text-pink-neon text-6xl sm:text-7xl">Visual Memories</h1>
          <p className="mx-auto mt-4 max-w-md text-sm italic text-foreground/70">
            Drag, scroll, and let the constellations of us unfold.
          </p>
        </header>

        <div className="overflow-x-auto pb-8">
          <div className="flex gap-8 px-8" style={{ width: "max-content" }}>
            {memories.map((m, i) => (
              <figure
                key={i}
                className="glass flex w-72 flex-shrink-0 flex-col p-4 transition-transform duration-500 hover:-translate-y-3 sm:w-80"
                style={{
                  boxShadow: i % 2 ? "var(--shadow-pink)" : "var(--shadow-cyan)",
                  transform: `rotate(${i % 2 ? -1.5 : 1.5}deg)`,
                }}
              >
                <div
                  className="relative h-72 w-full overflow-hidden rounded-lg"
                  style={{
                    background: `radial-gradient(circle at 30% 30%, oklch(0.7 0.2 ${m.hue} / 0.7), oklch(0.15 0.08 ${m.hue + 40}) 70%)`,
                  }}
                >
                  <div className="absolute inset-0 opacity-60" style={{
                    backgroundImage:
                      "radial-gradient(1px 1px at 20% 30%, white, transparent), radial-gradient(1px 1px at 70% 60%, white, transparent), radial-gradient(1.5px 1.5px at 45% 80%, white, transparent), radial-gradient(1px 1px at 85% 20%, white, transparent)",
                  }} />
                  <div className="absolute inset-x-0 bottom-0 flex justify-center pb-6">
                    <span className="text-script text-pink-neon text-3xl">Us</span>
                  </div>
                  <p className="absolute right-3 top-3 text-[10px] uppercase tracking-widest text-white/70">
                    {String(i + 1).padStart(2, "0")} / 06
                  </p>
                </div>
                <figcaption className="mt-4 px-2 text-center text-xs leading-relaxed text-foreground/80">
                  {m.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <button onClick={next} className="btn-pill btn-pill-pink">Light The Candles</button>
        </div>
      </div>
    </CosmicLayout>
  );
}
