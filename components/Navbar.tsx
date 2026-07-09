"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";

const links = [
  { label: "Portfolio", href: "#portfolio" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Reviews", href: "#reviews" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-navy-line/60 bg-navy-deep/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 pt-4 pb-2 lg:px-10">
        <a
          href="#top"
          data-cursor-hover
          className=" font-display text-xl font-bold tracking-tight text-white flex items-center gap-2 "
        >
          <div className="mb-3 -mt-4 -ml-6 -mr-11 rounded-lg flex items-center justify-center text-white ">
            <Image
              src="/mastodon-silhouette.png"
              alt='logo'
              height={100}
              width={100}
              className=''
            />
          </div>
          Mastodon{" "}
          <span className="bg-chrome-gradient bg-clip-text text-transparent">
            Ventures
          </span>
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-cursor-hover
              className="font-mono text-[11px] uppercase tracking-widest text-fog transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          data-cursor-hover
          className="hidden rounded-full border border-chrome/50 bg-[length:200%_auto] bg-left px-6 py-2.5 font-mono text-[11px] uppercase tracking-widest text-chrome transition-[background-position,color] duration-700 hover:bg-chrome-gradient hover:bg-right hover:text-navy-deep lg:inline-block"
        >
          Start a Conversation
        </a>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="text-white lg:hidden"
          data-cursor-hover
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-navy-line/60 bg-navy-deep/95 backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-6 py-6">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-navy-line/40 py-4 font-display text-2xl text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-6 rounded-full border border-chrome/50 px-6 py-3 text-center font-mono text-[11px] uppercase tracking-widest text-chrome"
              >
                Start a Conversation
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
