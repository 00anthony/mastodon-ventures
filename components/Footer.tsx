const links = [
  { label: "Portfolio", href: "#portfolio" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Reviews", href: "#reviews" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 -mt-10 rounded-t-[2.5rem] border-t border-navy-line/60 bg-navy-deep px-6 pb-10 pt-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 border-b border-navy-line/50 pb-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.6fr_0.6fr_0.8fr]">
          <div>
            <a href="#top" className="font-display text-2xl font-bold text-white">
              Mastodon{" "}
              <span className="bg-chrome-gradient bg-clip-text text-transparent">
                Ventures
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-fog">
              Strategic advisory for restaurant acquisitions, recapitalizations,
              and exits between $20M and $400M in enterprise value.
            </p>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-fog-dark">
              Navigate
            </p>
            <ul className="mt-5 space-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-fog transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-fog-dark">
              Legal
            </p>
            <ul className="mt-5 space-y-3">
              <li>
                <a href="#" className="text-sm text-fog transition-colors hover:text-white">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-fog transition-colors hover:text-white">
                  Terms of Use
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-fog transition-colors hover:text-white">
                  Disclosures
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-fog-dark">
              Contact
            </p>
            <ul className="mt-5 space-y-3 text-sm text-fog">
              <li>advisory@mastodonventures.com</li>
              <li>+1 (888) 555-0142</li>
              <li>Austin, TX</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 sm:flex-row">
          <p className="font-mono text-[10px] uppercase tracking-widest text-fog-dark">
            &copy; {new Date().getFullYear()} Mastodon Ventures. All rights reserved.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-widest text-fog-dark">
            Securities offered where applicable through licensed affiliates.
          </p>
        </div>
      </div>
    </footer>
  );
}
