"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const SIZE_PX = { sm: 40, md: 72, lg: 96, xl: 128 };

export default function ZoogelLogo({ size = "xl" }: { size?: "sm" | "md" | "lg" | "xl" }) {
  const px = SIZE_PX[size];
  return (
    <motion.div
      className="inline-flex items-center justify-center select-none"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <Image
        src="/zoogel-logo.png"
        alt="Zoogel"
        width={px}
        height={px}
        className="object-contain"
        priority
      />
    </motion.div>
  );
}
