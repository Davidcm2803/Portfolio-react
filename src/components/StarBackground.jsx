import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useScroll,
} from "motion/react";
import { NeuroNoise } from "@paper-design/shaders-react";
import { useDarkTheme } from "@/hooks/useDarkTheme";

const LITE =
  typeof navigator !== "undefined" &&
  ((navigator.hardwareConcurrency ?? 8) <= 4 ||
    (navigator.deviceMemory ?? 8) <= 4);

const GLOBAL_SHADER_MAX_PIXELS = LITE ? 280_000 : 600_000;

export const StarBackground = () => {
  const isDark = useDarkTheme();
  const reduce = useReducedMotion();

  const pointerX = useMotionValue(-600);
  const pointerY = useMotionValue(-600);

  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 28, mass: 0.4 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 28, mass: 0.4 });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handlePointerMove = (e) => {
      pointerX.set(e.clientX - 300);
      pointerY.set(e.clientY - 300);
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [pointerX, pointerY]);

  return (
    <>
      {/* Top Scroll Progress Bar: Red in Dark Mode, Black in Light Mode */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className={`fixed top-0 left-0 right-0 h-[2px] origin-left z-50 pointer-events-none transition-colors duration-300 ${
          isDark
            ? "bg-gradient-to-r from-red-700 via-red-500 to-rose-400"
            : "bg-gradient-to-r from-zinc-950 via-zinc-700 to-zinc-900"
        }`}
      />

      {/* Full-Site Fixed Cyberpunk Blackwall WebGL Background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 overflow-hidden pointer-events-none z-0"
      >
        <NeuroNoise
          key={isDark ? "site-blackwall-dark" : "site-blackwall-light"}
          width="100%"
          height="100%"
          colorBack={isDark ? "#050002" : "#ffffff"}
          colorMid={isDark ? "#b91c1c" : "#18181b"}
          colorFront={isDark ? "#ff1a40" : "#000000"}
          brightness={isDark ? 0.09 : 0.12}
          contrast={isDark ? 0.42 : 0.36}
          scale={1.3}
          minPixelRatio={1}
          maxPixelCount={GLOBAL_SHADER_MAX_PIXELS}
          speed={reduce ? 0 : LITE ? 0.24 : 0.42}
          className="w-full h-full"
        />

        {/* Tactical grid + scanlines: Red in Dark, Black in Light */}
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${
            isDark
              ? "blackwall-grid opacity-45"
              : "blackwall-grid-light opacity-55"
          }`}
        />
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${
            isDark
              ? "blackwall-scanlines opacity-70"
              : "blackwall-scanlines-light opacity-50"
          }`}
        />

        {/* Readability veil: Deep Black+Red in Dark, Crisp White+Black in Light */}
        <div
          className={`absolute inset-0 transition-colors duration-300 ${
            isDark ? "bg-[#070103]/55" : "bg-white/74"
          }`}
        />

        {/* Subtle cursor spotlight */}
        <motion.div
          className="hidden md:block absolute w-[600px] h-[600px] rounded-full opacity-[0.09] blur-3xl will-change-transform"
          style={{
            x: smoothX,
            y: smoothY,
            background: isDark
              ? "radial-gradient(circle, rgba(255,26,64,0.75) 0%, rgba(185,28,28,0.28) 45%, transparent 70%)"
              : "radial-gradient(circle, rgba(9,9,11,0.35) 0%, rgba(39,39,42,0.12) 45%, transparent 70%)",
          }}
        />
      </div>
    </>
  );
};
