"use client";

import { useEffect, useRef, useState } from "react";

type Bill = {
  id: number;
  tx: number;
  ty: number;
  rot: number;
  x: number;
  y: number;
};

export default function CursorFollower() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [bills, setBills] = useState<Bill[]>([]);
  const billId = useRef(0);

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    setEnabled(isFine);
    if (!isFine) return;

    document.documentElement.classList.add("custom-cursor");

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: pos.x, y: pos.y };

    let raf = 0;
    const loop = () => {
      ring.x += (pos.x - ring.x) * 0.18;
      ring.y += (pos.y - ring.y) * 0.18;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x - 3}px, ${pos.y - 3}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x - 18}px, ${ring.y - 18}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      const target = e.target as HTMLElement;
      setHovering(!!target.closest("[data-cursor-hover]"));
    };

    const onDown = (e: MouseEvent) => {
      const count = 6 + Math.floor(Math.random() * 3);
      const newBills: Bill[] = Array.from({ length: count }).map(() => {
        const angle = Math.random() * Math.PI * 2;
        const distance = 40 + Math.random() * 50;
        billId.current += 1;
        return {
          id: billId.current,
          tx: Math.cos(angle) * distance,
          ty: Math.sin(angle) * distance - 20,
          rot: (Math.random() - 0.5) * 240,
          x: e.clientX,
          y: e.clientY,
        };
      });
      setBills((prev) => [...prev, ...newBills]);
      window.setTimeout(() => {
        setBills((prev) => prev.filter((b) => !newBills.includes(b)));
      }, 950);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("custom-cursor");
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[100] h-[6px] w-[6px] rounded-full bg-chrome"
        aria-hidden
      />
      <div
        ref={ringRef}
        className={`pointer-events-none fixed left-0 top-0 z-[100] h-9 w-9 rounded-full border transition-[width,height,border-color] duration-200 ${
          hovering ? "border-chrome scale-125" : "border-fog/50"
        }`}
        aria-hidden
      />
      {bills.map((b) => (
        <span
          key={b.id}
          className="pointer-events-none fixed z-[100] animate-billFly select-none font-mono text-[11px] font-medium text-chrome"
          style={
            {
              left: b.x - 8,
              top: b.y - 6,
              "--tx": `${b.tx}px`,
              "--ty": `${b.ty}px`,
              "--rot": `${b.rot}deg`,
            } as React.CSSProperties
          }
          aria-hidden
        >
          $
        </span>
      ))}
    </>
  );
}
