import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { CosmicLayout } from "@/components/CosmicLayout";
import gsap from "gsap";
import { useRef } from "react";

export const Route = createFileRoute("/letter")({
  head: () => ({
    meta: [
      { title: "The Message — Ethereal Whispers" },
      { name: "description", content: "A letter written in starlight." },
      { property: "og:title", content: "The Message" },
      { property: "og:description", content: "The final whisper from the cosmos." },
    ],
  }),
  component: LetterPage,
});

function LetterPage() {
  const navigate = useNavigate();
  const wrapRef = useRef<HTMLDivElement>(null);

  const replay = () => {
    gsap.to(wrapRef.current, {
      opacity: 0, scale: 0.95, filter: "blur(20px)", duration: 0.9, ease: "power2.in",
      onComplete: () => navigate({ to: "/" }),
    });
  };

  return (
    <CosmicLayout>
      <div ref={wrapRef} className="mx-auto flex min-h-screen max-w-3xl items-center justify-center px-6 py-16">
        <article className="glass w-full p-10 sm:p-16" style={{ boxShadow: "var(--shadow-pink)" }}>
          <header className="mb-10 text-center">
            <p className="mb-3 text-xs uppercase tracking-[0.4em] text-cyan-neon">Final Whisper</p>
            <h1 className="text-pink-neon text-6xl sm:text-7xl">My Dearest</h1>
            <div className="mx-auto mt-6 h-px w-32 bg-gradient-to-r from-transparent via-[var(--pink-glow)] to-transparent" />
          </header>

          <div className="space-y-7 text-foreground/90">
            <p className="text-script text-pink-neon text-3xl leading-snug sm:text-4xl">
              If the stars could speak, they would only know your name.
            </p>

            <p className="text-base leading-relaxed sm:text-lg">
              Long before I learned the language of the constellations, I was already orbiting you.
              Every quiet thought I have ever had, every wish I have whispered to a midnight sky,
              somehow folded itself into the shape of you. You are the soft hum beneath my noisy days,
              the gravity that turns my chaos into rhythm.
            </p>

            <p className="text-base leading-relaxed sm:text-lg">
              I love the way the world goes still when you laugh. I love how silence beside you feels
              like a song. I love that we have built something the universe seems to be quietly proud of —
              a little galaxy of inside jokes, late-night promises, and mornings that taste like beginnings.
            </p>

            <p className="text-base leading-relaxed sm:text-lg">
              If forever were a place, I would build us a house there with windows facing every sunrise.
              If forever were a sound, it would be your heartbeat against mine. And if forever ever
              tries to end, know this: I will simply spin a new one out of starlight, and find you again.
            </p>

            <p className="text-script text-pink-neon pt-4 text-right text-4xl">
              — Always, in every universe.
            </p>
          </div>

          <div className="mt-12 text-center">
            <button onClick={replay} className="btn-pill">Replay</button>
          </div>
        </article>
      </div>
    </CosmicLayout>
  );
}
