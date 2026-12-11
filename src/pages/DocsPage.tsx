import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Container } from '../components/ui';
import { Link, navigate, useDocumentTitle } from '../router';
import { GUIDES } from './docsGuides';

function categoryFor(slug: string) {
  if (['getting-started', 'shortcuts', 'general-settings', 'advanced-settings'].includes(slug)) return 'Using Voca';
  if (['models', 'adding-models'].includes(slug)) return 'Speech models';
  if (['dictionary', 'ai-polish', 'paste-help'].includes(slug)) return 'Your words';
  if (['privacy', 'debugging', 'faq', 'about-voca'].includes(slug)) return 'Help & privacy';
  return 'Guides';
}
export const DocsPage: React.FC<{ slug: string }> = ({ slug }) => {
  const [query, setQuery] = useState('');
  const index = Math.max(0, GUIDES.findIndex((g) => g.slug === slug));
  const guide = GUIDES[index];
  const prev = GUIDES[index - 1];
  const next = GUIDES[index + 1];

  useDocumentTitle(`${guide.title} — Voca Help`, guide.summary);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GUIDES;
    return GUIDES.filter((g) =>
      `${g.title} ${g.summary} ${g.keywords}`.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <Container className="docs-layout grid gap-12 pt-12 pb-32 md:grid-cols-[240px_1fr] md:gap-20 md:pt-20">
      {/* Sidebar */}
      <aside className="md:sticky md:top-24 md:self-start">
        <div className="flex items-center gap-2 border-b border-line pb-3">
          <Search size={15} className="text-subtle" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What do you need help with?"
            aria-label="Search docs"
            className="w-full bg-transparent text-sm text-fg placeholder:text-subtle outline-none"
          />
        </div>

        {/* Mobile: compact select */}
        <select
          value={guide.slug}
          onChange={(e) => navigate(`/docs/${e.target.value}`)}
          aria-label="Choose a guide"
          className="mt-4 h-11 w-full rounded-xl border border-line bg-bg px-3 text-sm text-fg md:hidden"
        >
          {results.map((g) => (
            <option key={g.slug} value={g.slug}>{g.title}</option>
          ))}
        </select>

        <p className="mt-5 hidden font-mono text-[10px] uppercase tracking-[0.16em] text-subtle md:block">Browse guides</p>
        <nav aria-label="Docs" className="mt-3 hidden flex-col md:flex">
          {results.map((g, i) => {
            const active = g.slug === guide.slug;
            const category = categoryFor(g.slug);
            const newCategory = !results[i - 1] || categoryFor(results[i - 1].slug) !== category;
            return (
              <React.Fragment key={g.slug}>
                {newCategory && <span className="mt-5 mb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">{category}</span>}
                <Link to={`/docs/${g.slug}`} aria-current={active ? 'page' : undefined} className={`-ml-px border-l py-2 pl-4 text-sm transition-colors ${active ? 'border-teal text-teal-text' : 'border-line text-muted hover:text-fg'}`}>{g.title}</Link>
              </React.Fragment>
            );
          })}
          {results.length === 0 && <p className="py-2 text-sm text-subtle">No matches.</p>}
        </nav>
      </aside>

      {/* Article */}
      <article className="max-w-[640px]">
        <p className="text-sm text-subtle">Voca help · {index + 1} of {GUIDES.length}</p>
        <h1 className="font-display docs-title mt-2 text-5xl leading-[1.02] tracking-[-0.025em] sm:text-6xl">{guide.title}</h1>
        <p className="mt-4 text-lg text-muted">{guide.summary}</p>

        <div className="mt-14 text-[16px]">{guide.body}</div>

        <div className="mt-20 grid grid-cols-2 gap-4 border-t border-line pt-8 text-sm">
          <div>
            {prev && (
              <Link to={`/docs/${prev.slug}`} className="group block">
                <span className="text-subtle">Previous</span>
                <span className="mt-1 block text-fg group-hover:text-teal-text">{prev.title}</span>
              </Link>
            )}
          </div>
          <div className="text-right">
            {next && (
              <Link to={`/docs/${next.slug}`} className="group block">
                <span className="text-subtle">Next</span>
                <span className="mt-1 block text-fg group-hover:text-teal-text">{next.title}</span>
              </Link>
            )}
          </div>
        </div>
      </article>
    </Container>
  );
};

