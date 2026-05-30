"use client";
import { motion, AnimatePresence } from "framer-motion";
import { ZoogelTheme } from "@/lib/themes/types";
import { useMemo } from "react";

interface ParticleProps { theme: ZoogelTheme; count?: number }

function Particle({ emoji, index, total }: { emoji: string; index: number; total: number }) {
  const slot = (index / total) * 100;
  const delay = (index * 0.15) % 2;
  const dur = 1.8 + (index % 4) * 0.4;
  const yAmp = 8 + (index % 3) * 6;
  return (
    <motion.span
      className="absolute text-lg select-none pointer-events-none"
      style={{ left: `${slot}%`, top: `${-20 - (index % 4) * 12}%` }}
      animate={{ y: [0, -yAmp, 0], opacity: [0.7, 1, 0.7], rotate: [-8, 8, -8], scale: [0.9, 1.1, 0.9] }}
      transition={{ duration: dur, repeat: Infinity, delay, ease: "easeInOut" }}
    >
      {emoji}
    </motion.span>
  );
}

function SnowParticle({ index }: { index: number }) {
  const x = (index * 17 + 3) % 100;
  const dur = 3 + (index % 4);
  const delay = (index * 0.3) % 3;
  return (
    <motion.span className="absolute text-sm select-none pointer-events-none"
      style={{ left: `${x}%`, top: "-10%" }}
      animate={{ y: ["0%", "110%"], x: [0, (index % 2 === 0 ? 15 : -15)], opacity: [0.8, 0.8, 0] }}
      transition={{ duration: dur, repeat: Infinity, delay, ease: "linear" }}>
      ❄️
    </motion.span>
  );
}

function FireworkBurst({ index }: { index: number }) {
  const colors = ["#FFD700", "#FF6B00", "#FF1493", "#00BCD4", "#FF4500"];
  const x = 10 + (index * 30) % 80;
  const delay = index * 0.8;
  return (
    <motion.div className="absolute pointer-events-none"
      style={{ left: `${x}%`, top: "5%" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0] }}
      transition={{ duration: 1.5, repeat: Infinity, delay, repeatDelay: 2 }}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
        <motion.div key={i} className="absolute w-1 h-1 rounded-full"
          style={{ background: colors[index % colors.length], transformOrigin: "0 0" }}
          initial={{ scale: 0, x: 0, y: 0 }}
          animate={{ scale: [0, 1, 0], x: Math.cos(angle * Math.PI / 180) * 30, y: Math.sin(angle * Math.PI / 180) * 30 }}
          transition={{ duration: 1.2, repeat: Infinity, delay: delay + i * 0.02, repeatDelay: 2 }} />
      ))}
    </motion.div>
  );
}

function ConfettiPiece({ index }: { index: number }) {
  const colors = ["#FF6B00", "#FFD700", "#FF1493", "#00BCD4", "#34a853", "#ea4335", "#1a73e8"];
  const x = (index * 13) % 100;
  const delay = (index * 0.25) % 4;
  const dur = 2.5 + (index % 3);
  return (
    <motion.div className="absolute w-2 h-3 pointer-events-none"
      style={{ left: `${x}%`, top: "-5%", background: colors[index % colors.length], borderRadius: "1px" }}
      animate={{ y: ["0%", "110%"], rotate: [0, 360 * (index % 2 === 0 ? 1 : -1)], x: [0, (index % 2 === 0 ? 20 : -20)] }}
      transition={{ duration: dur, repeat: Infinity, delay, ease: "linear" }} />
  );
}

function HeartParticle({ index }: { index: number }) {
  const x = (index * 11 + 5) % 100;
  const delay = (index * 0.35) % 3;
  const dur = 2 + (index % 3) * 0.5;
  return (
    <motion.span className="absolute text-sm select-none pointer-events-none"
      style={{ left: `${x}%`, bottom: "-10%" }}
      animate={{ y: ["0%", "-120%"], opacity: [0.9, 0.9, 0], scale: [0.8, 1.2, 0.8] }}
      transition={{ duration: dur, repeat: Infinity, delay, ease: "easeOut" }}>
      {["❤️", "💕", "💗", "💖"][index % 4]}
    </motion.span>
  );
}

function LeafParticle({ index }: { index: number }) {
  const x = (index * 15) % 100;
  const delay = (index * 0.4) % 4;
  const dur = 3 + (index % 3);
  return (
    <motion.span className="absolute text-sm select-none pointer-events-none"
      style={{ left: `${x}%`, top: "-8%" }}
      animate={{ y: ["0%", "110%"], rotate: [0, 180, 360], x: [0, 15, -15, 0] }}
      transition={{ duration: dur, repeat: Infinity, delay, ease: "easeInOut" }}>
      {["🍂", "🍁", "🌿", "🌸", "🌺"][index % 5]}
    </motion.span>
  );
}

function OrbitDot({ index, total }: { index: number; total: number }) {
  const angle = (index / total) * 360;
  return (
    <motion.div className="absolute w-2 h-2 rounded-full pointer-events-none"
      style={{ background: ["#1a73e8", "#ea4335", "#fbbc04", "#34a853"][index % 4], top: "50%", left: "50%", marginTop: "-4px", marginLeft: "-4px" }}
      animate={{ rotate: 360 }}
      transition={{ duration: 3 + index * 0.5, repeat: Infinity, ease: "linear", delay: index * 0.2 }}
      transformTemplate={({ rotate }) => `rotate(${rotate}) translateX(${40 + index * 8}px)`} />
  );
}

function BubbleParticle({ index }: { index: number }) {
  const x = (index * 13 + 5) % 90;
  const delay = (index * 0.4) % 4;
  const size = 8 + (index % 3) * 6;
  return (
    <motion.div className="absolute rounded-full border-2 border-[#0288D1]/40 pointer-events-none"
      style={{ left: `${x}%`, bottom: "-5%", width: size, height: size }}
      animate={{ y: ["0%", "-120%"], opacity: [0.6, 0.6, 0], scale: [0.8, 1.1, 0.8] }}
      transition={{ duration: 3 + delay, repeat: Infinity, delay, ease: "easeOut" }} />
  );
}

export default function ParticleSystem({ theme, count = 12 }: ParticleProps) {
  const { effect, particleEmojis = [], particleCount = count } = theme.animation;
  const n = Math.min(particleCount, 20);

  if (effect === "none") return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {effect === "sparkle" && particleEmojis.slice(0, n).map((e, i) => (
        <Particle key={i} emoji={e} index={i} total={n} />
      ))}
      {effect === "snow" && Array.from({ length: n }).map((_, i) => <SnowParticle key={i} index={i} />)}
      {effect === "fireworks" && Array.from({ length: Math.min(n, 4) }).map((_, i) => <FireworkBurst key={i} index={i} />)}
      {effect === "confetti" && Array.from({ length: n }).map((_, i) => <ConfettiPiece key={i} index={i} />)}
      {effect === "hearts" && Array.from({ length: n }).map((_, i) => <HeartParticle key={i} index={i} />)}
      {effect === "leaves" && Array.from({ length: n }).map((_, i) => <LeafParticle key={i} index={i} />)}
      {effect === "petals" && particleEmojis.slice(0, n).map((e, i) => <Particle key={i} emoji={e} index={i} total={n} />)}
      {effect === "orbit" && Array.from({ length: Math.min(n, 6) }).map((_, i) => <OrbitDot key={i} index={i} total={6} />)}
      {effect === "bubbles" && Array.from({ length: n }).map((_, i) => <BubbleParticle key={i} index={i} />)}
      {effect === "stars" && particleEmojis.slice(0, n).map((e, i) => <Particle key={i} emoji={e} index={i} total={n} />)}
      {effect === "balloons" && particleEmojis.slice(0, n).map((e, i) => <HeartParticle key={i} index={i} />)}
      {effect === "fire" && particleEmojis.slice(0, n).map((e, i) => <HeartParticle key={i} index={i} />)}
    </div>
  );
}
