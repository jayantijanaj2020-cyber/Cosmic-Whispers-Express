import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";

export function CosmicLayout({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    gsap.fromTo(
      ref.current,
      { opacity: 0, y: 20, filter: "blur(12px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.1, ease: "power3.out" }
    );
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <div className="starfield" />
      <div ref={ref} className="relative z-10 min-h-screen w-full">
        {children}
      </div>
    </div>
  );
}
