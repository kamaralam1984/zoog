"use client";
import Image from "next/image";
import { motion, MotionValue, AnimatePresence } from "framer-motion";
import { useThemeEngine } from "@/hooks/useThemeEngine";
import { DEFAULT_COLORS } from "@/lib/themes/types";
import ParticleSystem from "./ParticleSystem";

const LETTERS = ["Z", "O", "O", "G", "E", "L"];

// Logo animation variants per LogoAnimation type
const LETTER_VARIANTS = {
  bounce: { animate: { y: [0, -6, 0] }, transition: { duration: 0.6, repeat: Infinity, repeatDelay: 2 } },
  pulse: { animate: { scale: [1, 1.05, 1] }, transition: { duration: 1.2, repeat: Infinity } },
  float: { animate: { y: [0, -4, 0] }, transition: { duration: 2.5, repeat: Infinity, ease: "easeInOut" } },
  shimmer: { animate: { opacity: [1, 0.7, 1] }, transition: { duration: 1.5, repeat: Infinity } },
  glow: { animate: { filter: ["brightness(1)", "brightness(1.3)", "brightness(1)"] }, transition: { duration: 1.8, repeat: Infinity } },
  wave: {}, // handled per-letter with delay
  elastic: { animate: { scale: [1, 1.12, 0.95, 1.05, 1] }, transition: { duration: 0.8, repeat: Infinity, repeatDelay: 3 } },
  rotate: { animate: { rotate: [0, 5, -5, 0] }, transition: { duration: 2, repeat: Infinity } },
  none: {},
  rainbow: {}, // handled with color cycling
};

interface Props {
  springX?: MotionValue<number>;
  springY?: MotionValue<number>;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  showBadge?: boolean;
  showParticles?: boolean;
}

export default function DynamicLogo({
  springX, springY, className = "", size = "xl",
  showBadge = true, showParticles = true,
}: Props) {
  const { theme, mounted, trackClick } = useThemeEngine();
  const colors = theme?.colors ?? DEFAULT_COLORS;
  const logoAnim = theme?.animation.logoAnimation ?? "none";

  const fontSizes = { sm: "2rem", md: "4rem", lg: "5.5rem", xl: "7rem" };
  const fs = fontSizes[size];

  // Per-letter delay for wave
  const getLetterTransition = (i: number) => {
    if (logoAnim === "wave") return { delay: i * 0.08, duration: 0.4 };
    return { delay: i * 0.06, duration: 0.3 };
  };

  return (
    <motion.div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={springX && springY ? { x: springX, y: springY } : {}}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      onClick={trackClick}
    >
      {/* Particles */}
      {showParticles && mounted && theme && (
        <ParticleSystem theme={theme} count={10} />
      )}

      {/* Logo letters */}
      <div className="flex items-center gap-0">
        {LETTERS.map((l, i) =>
          l === "O" ? (
            <motion.span
              key={i}
              className="inline-flex items-center justify-center leading-none"
              style={{ fontSize: fs, width: "0.68em", height: "1em" }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getLetterTransition(i)}
            >
              <motion.span
                className="rounded-full overflow-hidden block flex-shrink-0 transition-all duration-700"
                style={{ width: "0.82em", height: "0.82em", border: `0.06em solid ${colors[i]}` }}
                animate={mounted && logoAnim === "pulse" ? { scale: [1, 1.06, 1] } : {}}
                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
              >
                <Image src="/earth.gif" alt="Earth" width={100} height={100}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  unoptimized priority />
              </motion.span>
            </motion.span>
          ) : (
            <motion.span
              key={i}
              className="font-bold leading-none transition-colors duration-700"
              style={{ color: colors[i], fontSize: fs }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getLetterTransition(i)}
            >
              {l}
            </motion.span>
          )
        )}
      </div>

      {/* Theme badge */}
      <AnimatePresence>
        {showBadge && mounted && theme && (
          <motion.div
            key={theme.id}
            className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap"
            initial={{ opacity: 0, y: 4, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ delay: 0.5, duration: 0.3 }}
          >
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white border border-[#e8eaed] shadow-sm text-[#5f6368]">
              {theme.emoji} {theme.name}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
