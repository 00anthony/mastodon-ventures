"use client";

import { motion } from "framer-motion";

/**
 * CSS + Framer Motion wireframe orb, shown while the real Spline scene
 * loads (and as a safe fallback if it fails to load at all).
 */
export default function SplineFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <motion.div
        className="relative h-[320px] w-[320px] sm:h-[420px] sm:w-[420px]"
        animate={{ rotateY: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="absolute inset-0 rounded-full border border-chrome/25"
            style={{
              transform: `rotateX(${i * 30}deg)`,
            }}
          />
        ))}
        {[0, 1, 2].map((i) => (
          <div
            key={`v-${i}`}
            className="absolute inset-0 rounded-full border border-fog/15"
            style={{
              transform: `rotateY(${i * 60}deg)`,
            }}
          />
        ))}
        <motion.div
          className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-chrome"
          animate={{
            boxShadow: [
              "0 0 20px 4px rgba(183,194,202,0.5)",
              "0 0 40px 10px rgba(183,194,202,0.25)",
              "0 0 20px 4px rgba(183,194,202,0.5)",
            ],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      <motion.div
        className="absolute h-[420px] w-[420px] rounded-full sm:h-[540px] sm:w-[540px]"
        style={{
          background:
            "radial-gradient(circle, rgba(183,194,202,0.12) 0%, rgba(183,194,202,0) 70%)",
        }}
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
