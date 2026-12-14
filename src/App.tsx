import React, { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { Footer } from './components/Footer';
import { LicensesModal } from './components/LicensesModal';
import { Nav } from './components/Nav';
import { Container } from './components/ui';
import { AboutPage } from './pages/AboutPage';
import { DocsPage } from './pages/DocsPage';
import { DownloadPage } from './pages/DownloadPage';
import { HomePage } from './pages/HomePage';
import { PrivacyPage } from './pages/PrivacyPage';
import { GUIDES } from './pages/docsGuides';
import { Link, usePathname } from './router';

function route(pathname: string): React.ReactNode {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return <HomePage />;
  if (path === '/download') return <DownloadPage />;
  if (path === '/about') return <AboutPage />;
  if (path === '/privacy') return <PrivacyPage />;
  if (path === '/docs') return <DocsPage slug={GUIDES[0].slug} />;
  const doc = path.match(/^\/docs\/([\w-]+)$/);
  if (doc && GUIDES.some((g) => g.slug === doc[1])) return <DocsPage slug={doc[1]} />;
  return (
    <Container className="flex flex-col items-center py-40 text-center">
      <h1 className="font-display text-6xl">Nothing here.</h1>
      <Link to="/" className="mt-6 text-muted hover:text-fg">Back home →</Link>
    </Container>
  );
}

export const App: React.FC = () => {
  const pathname = usePathname();
  const [licensesOpen, setLicensesOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-bg text-fg">
      <Nav />
      <main className="flex-1">{route(pathname)}</main>
      <Footer onOpenLicenses={() => setLicensesOpen(true)} />
      <LicensesModal open={licensesOpen} onClose={() => setLicensesOpen(false)} />
      <Analytics />
    </div>
  );
};

export default App;
