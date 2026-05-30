"use client";
import Image from "next/image";
import { motion, MotionValue } from "framer-motion";
import { useLogoTheme } from "@/hooks/useLogoTheme";
import { DEFAULT_COLORS } from "@/lib/logo-themes";

const LETTERS = ["Z", "O", "O", "G", "E", "L"];

// Particle positions: [left%, top%]
const PARTICLE_SLOTS: [number, number][] = [
  [5, -35], [22, -45], [40, -38], [58, -44], [75, -33],
];

interface Props {
  springX?: MotionValue<number>;
  springY?: MotionValue<number>;
  className?: string;
}

export default function DynamicLogo({ springX, springY, className = "" }: Props) {
  const { theme } = useLogoTheme();
  const colors = theme?.colors ?? DEFAULT_COLORS;
  const particles = theme?.particles ?? [];

  return (
    <motion.div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={springX && springY ? { x: springX, y: springY } : {}}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Floating particles */}
      {particles.slice(0, 5).map((p, i) => (
        <motion.span
          key={i}
          className="absolute text-2xl select-none pointer-events-none"
          style={{ left: `${PARTICLE_SLOTS[i][0]}%`, top: `${PARTICLE_SLOTS[i][1]}%` }}
          animate={{ y: [0, -10, 0], opacity: [0.75, 1, 0.75], rotate: [-6, 6, -6] }}
          transition={{ duration: 2 + i * 0.35, repeat: Infinity, delay: i * 0.25 }}
        >
          {p}
        </motion.span>
      ))}

      {/* Logo letters */}
      <div className="flex items-center gap-0">
        {LETTERS.map((l, i) =>
          l === "O" ? (
            <motion.span
              key={i}
              className="inline-flex items-center justify-center leading-none"
              style={{ fontSize: "7rem", width: "0.68em", height: "1em" }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.3 }}
            >
              <span
                className="rounded-full overflow-hidden block flex-shrink-0"
                style={{ width: "0.82em", height: "0.82em", border: `0.06em solid ${colors[i]}` }}
              >
                <Image
                  src="/earth.gif"
                  alt="Earth"
                  width={100}
                  height={100}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  unoptimized
                  priority
                />
              </span>
            </motion.span>
          ) : (
            <motion.span
              key={i}
              style={{ color: colors[i], fontSize: "7rem" }}
              className="font-bold leading-none"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.3 }}
            >
              {l}
            </motion.span>
          )
        )}
      </div>

      {/* Active theme badge */}
      {theme && (
        <motion.div
          className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap"
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.3 }}
        >
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white border border-[#e8eaed] shadow-sm text-[#5f6368]">
            {theme.emoji} {theme.name}
          </span>
        </motion.div>
      )}
    </motion.div>
  );
}
