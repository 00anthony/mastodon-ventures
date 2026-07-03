"use client";

/**
 * Drop-in slot for a real Spline 3D scene.
 *
 * To wire up an actual Spline export:
 *   1. npm install already includes @splinetool/react-spline
 *   2. Uncomment the Spline import + <Spline/> block below
 *   3. Replace SPLINE_SCENE_URL with your published .splinecode URL
 *
 * Until then, this renders a lightweight animated wireframe orb built in
 * CSS + Framer Motion, sized and positioned to match where the 3D object
 * will sit, so swapping it in later is a one-line change.
 */

// import Spline from "@splinetool/react-spline";
// const SPLINE_SCENE_URL = "https://prod.spline.design/your-scene-id/scene.splinecode";

import { motion } from "framer-motion";

export default function SplineScene() {
  return (
    <div className="relative h-full w-full">
      {/* Real Spline embed — uncomment once you have a scene URL */}
      {/* <Spline scene={SPLINE_SCENE_URL} className="h-full w-full" /> */}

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
              className="absolute inset-0 rounded-full border border-brass/25"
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
            className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brass"
            animate={{ boxShadow: ["0 0 20px 4px rgba(201,168,119,0.5)", "0 0 40px 10px rgba(201,168,119,0.25)", "0 0 20px 4px rgba(201,168,119,0.5)"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

        <motion.div
          className="absolute h-[420px] w-[420px] rounded-full sm:h-[540px] sm:w-[540px]"
          style={{
            background:
              "radial-gradient(circle, rgba(201,168,119,0.12) 0%, rgba(201,168,119,0) 70%)",
          }}
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}
