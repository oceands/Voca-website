import React, { useState } from 'react';
import { ArrowUpRight, Download, ChevronDown } from 'lucide-react';
import { ModelPicker } from '../components/ModelPicker';
import { Container } from '../components/ui';
import { DOWNLOAD_CHOICES, RELEASES_PAGE_URL, VOCA_VERSION, getDownloadUrl, type TargetOS } from '../config/releases';
import { useDetectedOS } from '../hooks/useDetectedOS';
import { Link, useDocumentTitle } from '../router';

const DETAILS: Record<TargetOS, string[]> = {
  windows: ['Windows 10 or 11', 'Choose x64 or ARM64 to match your computer', 'Pick an .exe or .msi installer below'],
  macos: ['macOS 13 or later', 'Choose Apple Silicon or Intel', 'Pick a .dmg installer or app bundle below'],
};

const PlatformCard: React.FC<{ os: TargetOS; highlighted: boolean }> = ({ os, highlighted }) => {
  const choices = DOWNLOAD_CHOICES[os];
  const [selectedId, setSelectedId] = useState(choices[0].id);
  const selected = choices.find((choice) => choice.id === selectedId) ?? choices[0];
  const id = `download-choice-${os}`;
  return (
    <div
      className={`flex flex-col rounded-3xl border p-8 sm:p-10 ${
        highlighted ? 'border-line-strong bg-surface' : 'border-line'
      }`}
    >
      <div className="flex items-baseline justify-between">
        <h2 className="font-display text-4xl tracking-[-0.02em]">{os === 'windows' ? 'Windows' : 'macOS'}</h2>
        {highlighted && <span className="text-sm text-teal-text">Your system</span>}
      </div>

      <ul className="mt-8 flex flex-col gap-3 text-[15px] text-muted">
        {DETAILS[os].map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>

      <div className="mt-8">
        <label htmlFor={id} className="mb-2 block text-sm font-semibold">Choose your {os === 'windows' ? 'Windows version' : 'Mac version'}</label>
        <div className="relative">
          <select
            id={id}
            value={selectedId}
            onChange={(event) => setSelectedId(event.target.value)}
            className="min-h-12 w-full appearance-none rounded-xl border border-line-strong bg-bg px-4 pr-12 text-sm text-fg outline-none transition-colors focus:border-teal"
          >
            {choices.map((choice) => <option key={choice.id} value={choice.id}>{choice.label}</option>)}
          </select>
          <ChevronDown size={17} aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted" />
        </div>
      </div>

      <a
        href={getDownloadUrl(selected.fileName)}
        className={`mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-3 text-center text-sm font-semibold transition-colors sm:text-[15px] ${
          highlighted ? 'bg-teal text-bg hover:bg-teal-hover' : 'border border-line-strong text-fg hover:bg-surface'
        }`}
      >
        <Download size={16} aria-hidden="true" />
        {selected.buttonLabel}
      </a>
      {os === 'macos' && selected.id.endsWith('app') && <p className="mt-3 text-xs leading-relaxed text-subtle">The app bundle downloads as an archive. Open it, then move Voca.app into Applications.</p>}
    </div>
  );
};

export const DownloadPage: React.FC = () => {
  useDocumentTitle('Download Voca — Free voice typing for Windows and Mac', 'Download Voca for Windows or macOS, check system requirements, and compare speech models before you start.');
  const os = useDetectedOS();
  const order: TargetOS[] = os === 'macos' ? ['macos', 'windows'] : ['windows', 'macos'];

  return (
    <>
      <section className="pt-20 pb-24 sm:pt-28">
        <Container>
          <h1 className="font-display text-[56px] leading-none tracking-[-0.03em] sm:text-[80px]">Download Voca.</h1>
          <p className="mt-5 text-lg text-muted">Version {VOCA_VERSION}. Free, no account needed.</p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-subtle">Choose your computer type and installer below. Windows x64 suits most PCs; choose ARM64 for Snapdragon-based Windows computers. On Mac, choose Apple Silicon for an M-series chip or Intel for an older Mac.</p>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {order.map((o) => (
              <PlatformCard key={o} os={o} highlighted={os === o} />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-sm text-subtle">
            <a href={RELEASES_PAGE_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-fg">
              Release notes <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <Link to="/docs/getting-started" className="hover:text-fg">
              Installation guide
            </Link>
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-24 sm:py-32">
        <Container className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="font-display text-4xl leading-[1.05] tracking-[-0.02em] sm:text-5xl">
              Not sure which model?
            </h2>
            <p className="mt-4 text-muted">
              Pick a language and your hardware. Voca suggests the same during setup.
            </p>
          </div>
          <div className="md:col-span-8">
            <ModelPicker />
          </div>
        </Container>
      </section>
    </>
  );
};
