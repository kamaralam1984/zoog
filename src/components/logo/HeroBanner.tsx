"use client";
import { motion, AnimatePresence } from "framer-motion";
import { ZoogelTheme } from "@/lib/themes/types";
import { useThemeEngine } from "@/hooks/useThemeEngine";
import ParticleSystem from "./ParticleSystem";

interface Props {
  className?: string;
  minimal?: boolean;
}

export default function HeroBanner({ className = "", minimal = false }: Props) {
  const { theme, mounted } = useThemeEngine();

  if (!mounted || !theme) return null;

  const { gradient, accentColor, emoji, name, tagline, description } = theme;

  if (minimal) {
    return (
      <motion.div
        key={theme.id}
        className={`w-full py-1.5 text-center text-xs font-medium ${className}`}
        style={{ background: `linear-gradient(90deg, ${gradient?.from || accentColor}22, ${gradient?.to || accentColor}22)`, color: accentColor, borderBottom: `1px solid ${accentColor}33` }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
      >
        {emoji} {tagline}
      </motion.div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={theme.id}
        className={`relative w-full overflow-hidden rounded-2xl ${className}`}
        style={{ background: gradient ? `linear-gradient(135deg, ${gradient.from}, ${gradient.via || gradient.from}, ${gradient.to})` : accentColor + "22" }}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.5 }}
      >
        <ParticleSystem theme={theme} count={8} />
        <div className="relative z-10 px-6 py-8 text-center">
          <motion.div
            className="text-5xl mb-3 inline-block"
            animate={{ scale: [1, 1.08, 1], rotate: [-3, 3, -3] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            {emoji}
          </motion.div>
          <h2 className="text-xl font-bold mb-1" style={{ color: gradient ? "#FFFFFF" : accentColor, textShadow: gradient ? "0 1px 3px rgba(0,0,0,0.3)" : "none" }}>
            {name}
          </h2>
          <p className="text-sm font-medium opacity-90" style={{ color: gradient ? "#FFFFFF" : accentColor }}>
            {tagline}
          </p>
          {description && (
            <p className="text-xs mt-2 opacity-70" style={{ color: gradient ? "#FFFFFF" : "#5f6368" }}>
              {description}
            </p>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
