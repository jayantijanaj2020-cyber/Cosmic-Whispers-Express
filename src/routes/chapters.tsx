import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { CosmicLayout } from "@/components/CosmicLayout";
import { Star, Moon, Globe, Sparkles, Sun, Orbit } from "lucide-react";
import gsap from "gsap";
import { useEffect, useRef } from "react";

export const Route = createFileRoute("/chapters")({
  head: () => ({
    meta: [
      { title: "Sacred Chapters — Ethereal Whispers" },
      { name: "description", content: "Six sacred chapters of a celestial bond." },
      { property: "og:title", content: "Sacred Chapters" },
      { property: "og:description", content: "Six chapters etched in starlight." },
    ],
  }),
  component: ChaptersPage,
});

const chapters = [
  { title: "The Collision", text: "Two stars met, galaxy born.", Icon: Star },
  { title: "Midnight Sync", text: "Souls speak in silence.", Icon: Moon },
  { title: "Safe Orbit", text: "You are my only gravity.", Icon: Orbit },
  { title: "Pure Essence", text: "Your smile is my magic.", Icon: Sparkles },
  { title: "Infinite Trust", text: "Heart found its home.", Icon: Sun },
  { title: "Cosmic Bond", text: "Woven in the destiny.", Icon: Globe },
];

function ChaptersPage() {
  const navigate = useNavigate();
  const gridRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gridRef.current) return;
    gsap.fromTo(
      gridRef.current.children,
      { opacity: 0, y: 40, scale: 0.92 },
      { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.1, ease: "power3.out", delay: 0.3 }
    );
  }, []);

  const next = () => {
    gsap.to(wrapRef.current, {
      opacity: 0, y: -30, filter: "blur(15px)", duration: 0.8, ease: "power2.in",
      onComplete: () => navigate({ to: "/clock" }),
    });
  };

  return (
    <CosmicLayout>
      <div ref={wrapRef} className="mx-auto max-w-6xl px-6 py-20">
        <header className="mb-14 text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.4em] text-cyan-neon">Chapter Index</p>
          <h1 className="text-pink-neon text-6xl sm:text-7xl">Sacred Chapters</h1>
        </header>
        <div ref={gridRef} className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {chapters.map(({ title, text, Icon }, i) => (
            <div
              key={title}
              className="glass group relative overflow-hidden p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[var(--pink-glow)]"
              style={{ boxShadow: i % 2 ? "var(--shadow-pink)" : "var(--shadow-cyan)" }}
            >
              <Icon className="absolute right-5 top-5 h-5 w-5 text-cyan-neon opacity-80" strokeWidth={1.2} />
              <p className="mb-3 text-[10px] uppercase tracking-[0.35em] text-foreground/50">
                Chapter {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="text-pink-neon mb-3 text-4xl">{title}</h3>
              <p className="text-sm italic leading-relaxed text-foreground/80">{text}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <button onClick={next} className="btn-pill btn-pill-pink">
            Look Beyond Time
          </button>
        </div>
      </div>
    </CosmicLayout>
  );
}
