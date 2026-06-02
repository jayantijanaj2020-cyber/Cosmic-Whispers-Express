import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { CosmicLayout } from "@/components/CosmicLayout";
import gsap from "gsap";
import { useRef } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ethereal Whispers — A Cosmic Love Letter" },
      { name: "description", content: "Unlock a journey through the cosmos of two souls intertwined." },
      { property: "og:title", content: "Ethereal Whispers" },
      { property: "og:description", content: "A celestial love letter written in starlight." },
    ],
  }),
  component: LockPage,
});

function LockPage() {
  const navigate = useNavigate();
  const wrapRef = useRef<HTMLDivElement>(null);

  const unlock = () => {
    if (!wrapRef.current) return;
    gsap.to(wrapRef.current, {
      opacity: 0,
      scale: 1.05,
      filter: "blur(20px)",
      duration: 0.9,
      ease: "power2.in",
      onComplete: () => navigate({ to: "/chapters" }),
    });
  };

  return (
    <CosmicLayout>
      <div ref={wrapRef} className="flex min-h-screen items-center justify-center px-6 py-16">
        <div className="glass float max-w-2xl px-10 py-16 text-center sm:px-16 sm:py-20">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-cyan-neon">A Celestial Letter</p>
          <h1 className="text-pink-neon text-7xl sm:text-8xl">Ethereal Whispers</h1>
          <div className="mx-auto my-8 h-px w-24 bg-gradient-to-r from-transparent via-[var(--cyan-glow)] to-transparent" />
          <p className="mx-auto max-w-md text-base italic leading-relaxed text-foreground/85 sm:text-lg">
            "In a universe of chaotic noise, your heart is the only melody I choose to hear."
          </p>
          <button onClick={unlock} className="btn-pill mt-12">
            Unlock My Soul
          </button>
        </div>
      </div>
    </CosmicLayout>
  );
}
