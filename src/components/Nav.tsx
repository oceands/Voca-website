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
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (to: string) => pathname === to || pathname.startsWith(`${to}/`);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors ${
        scrolled || open ? 'border-b border-line bg-bg/85 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between px-6">
        <Link to="/" aria-label="Voca home" className="flex items-center">
          <AcousticBlossomLogo size={28} showWordmark />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              aria-current={isActive(l.to) ? 'page' : undefined}
              className={`text-sm transition-colors ${
                isActive(l.to) ? 'text-fg' : 'text-muted hover:text-fg'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-muted transition-colors hover:text-fg"
          >
            GitHub
          </a>
          <DownloadButton size="sm" />
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="flex h-10 w-10 items-center justify-center rounded-full text-fg md:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <nav aria-label="Mobile" className="flex flex-col gap-1 px-6 pb-6 md:hidden">
          {[...LINKS, { to: GITHUB_REPO_URL, label: 'GitHub' }].map((l) =>
            l.to.startsWith('http') ? (
              <a key={l.to} href={l.to} target="_blank" rel="noreferrer" className="py-3 text-lg text-muted">
                {l.label}
              </a>
            ) : (
              <Link key={l.to} to={l.to} className="py-3 text-lg text-fg">
                {l.label}
              </Link>
            )
          )}
        </nav>
      )}
    </header>
  );
};
