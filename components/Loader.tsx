"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    let raf: number;
    const start = performance.now();
    const duration = 2000;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.floor(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setDone(true), 280);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (done) {
      const t = setTimeout(() => {
        setHidden(true);
        document.body.style.overflow = "";
      }, 700);
      return () => clearTimeout(t);
    }
  }, [done]);

  if (hidden) return null;

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-navy-deep"
          initial={{ opacity: 1 }}
          animate={{ opacity: done ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.4em" }}
            animate={{ opacity: 1, letterSpacing: "0.28em" }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="mb-6 font-mono text-[11px] uppercase text-fog"
          >
            Restaurant M&amp;A Advisory
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
            className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl"
          >
            Mastodon Ventures
          </motion.h1>

          <div className="relative mt-10 h-px w-52 overflow-hidden bg-navy-line sm:w-64">
            <motion.div
              className="absolute inset-y-0 left-0 bg-chrome"
              style={{ width: `${progress}%` }}
              transition={{ ease: "linear" }}
            />
          </div>
          <p className="mt-4 font-mono text-[11px] text-fog-dark">{progress}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
