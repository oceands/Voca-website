import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { GITHUB_REPO_URL } from '../config/releases';
import { Link, usePathname } from '../router';
import { AcousticBlossomLogo } from './AcousticBlossomLogo';
import { DownloadButton } from './DownloadButton';

const LINKS = [
  { to: '/download', label: 'Download' },
  { to: '/about', label: 'About' },
  { to: '/docs', label: 'Docs' },
];

export const Nav: React.FC = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (to: string) => pathname === to || pathname.startsWith(`${to}/`);

  return (
    <header
      className={`pointer-events-none sticky top-0 z-40 w-full px-4 transition-all duration-300 ease-out ${
        scrolled ? 'pt-3 sm:pt-4' : 'pt-0'
      }`}
    >
      <div
        className={`pointer-events-auto mx-auto flex items-center justify-between transition-all duration-300 ease-out ${
          scrolled
            ? 'h-[54px] max-w-[740px] rounded-full border border-line-strong/90 bg-surface/90 pl-5 pr-2 shadow-[0_14px_40px_rgba(11,12,15,0.10),0_1px_2px_rgba(11,12,15,0.05)] backdrop-blur-xl'
            : 'h-16 max-w-[1120px] rounded-none border border-transparent bg-transparent px-2 sm:px-6 shadow-none'
        }`}
      >
        <Link to="/" aria-label="Voca home" className="flex shrink-0 items-center">
          <AcousticBlossomLogo size={scrolled ? 24 : 28} variant="light" showWordmark />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              aria-current={isActive(l.to) ? 'page' : undefined}
              className={`text-sm font-medium transition-colors ${
                isActive(l.to) ? 'text-fg' : 'text-muted hover:text-fg'
              }`}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-muted transition-colors hover:text-fg"
          >
            GitHub
          </a>
        </nav>

        <div className="hidden shrink-0 items-center md:flex">
          <DownloadButton size="sm" variant="nav-pill" />
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="flex h-10 w-10 items-center justify-center rounded-full text-fg md:hidden"
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      {open && (
        <nav
          aria-label="Mobile"
          className={`pointer-events-auto mx-auto mt-2 flex flex-col gap-1 rounded-2xl border border-line-strong bg-surface/95 p-4 shadow-[0_20px_50px_rgba(11,12,15,0.12)] backdrop-blur-xl md:hidden ${
            scrolled ? 'max-w-[740px]' : 'max-w-[1120px]'
          }`}
        >
          {[...LINKS, { to: GITHUB_REPO_URL, label: 'GitHub' }].map((l) =>
            l.to.startsWith('http') ? (
              <a
                key={l.to}
                href={l.to}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl px-3 py-2.5 text-base font-medium text-muted hover:bg-raised hover:text-fg"
              >
                {l.label}
              </a>
            ) : (
              <Link
                key={l.to}
                to={l.to}
                className={`rounded-xl px-3 py-2.5 text-base font-medium hover:bg-raised ${
                  isActive(l.to) ? 'text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                {l.label}
              </Link>
            )
          )}
          <div className="mt-2 pt-2 border-t border-line">
            <DownloadButton size="sm" variant="nav-pill" />
          </div>
        </nav>
      )}
    </header>
  );
};
