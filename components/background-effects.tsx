"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export function BackgroundEffects() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1200], [0, 180]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        className="absolute inset-x-[-20%] top-[-18%] h-[42rem] bg-[conic-gradient(from_130deg_at_50%_50%,rgba(59,130,246,.24),rgba(6,182,212,.12),rgba(139,92,246,.22),rgba(59,130,246,.24))] opacity-70 blur-3xl"
        style={{ y }}
      />
      <motion.div
        className="absolute inset-x-[-10%] bottom-[-28%] h-[38rem] bg-[linear-gradient(100deg,rgba(6,182,212,.12),rgba(59,130,246,.16),rgba(139,92,246,.18),transparent)] opacity-80 blur-3xl"
        animate={{ x: [0, -34, 24, 0], y: [0, 22, -18, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute inset-y-0 left-1/3 w-1/3 bg-[linear-gradient(180deg,transparent,rgba(6,182,212,.1),transparent)] blur-2xl"
        animate={{ x: [-80, 40, -20, -80] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="animated-grid absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_78%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent,rgba(3,7,18,.88)_72%)]" />
      <Particles />
    </div>
  );
}

function Particles() {
  return (
    <div className="absolute inset-0">
      {Array.from({ length: 28 }).map((_, index) => (
        <motion.span
          key={index}
          className="absolute size-1 rounded-full bg-cyan-200/40"
          initial={{
            x: `${(index * 37) % 100}vw`,
            y: `${(index * 53) % 100}vh`,
            opacity: 0.15 + (index % 5) * 0.08
          }}
          animate={{ y: ["0vh", "-16vh", "0vh"], opacity: [0.2, 0.65, 0.2] }}
          transition={{
            duration: 8 + (index % 7),
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.18
          }}
        />
      ))}
    </div>
  );
}
