import React, { useEffect, useState } from 'react';
import { Code2, FileText, Hash, Layers, Mail, MessageSquare, Terminal, CheckSquare } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Pill } from '../Pill';

const APPS = [
  {
    name: 'Slack',
    icon: Hash,
    snippet: 'Can we move the release check to 3 PM? Local builds are green.',
  },
  {
    name: 'VS Code',
    icon: Code2,
    snippet: '// Trim silence with Silero VAD before running local inference',
  },
  {
    name: 'Gmail',
    icon: Mail,
    snippet: 'Hi Maya, attached the benchmark summary from today’s test.',
  },
  {
    name: 'Notion',
    icon: FileText,
    snippet: 'Q4 Launch Notes — keep every weight offline and SHA-256 verified.',
  },
  {
    name: 'Linear',
    icon: CheckSquare,
    snippet: 'Fix modifier-only shortcut detection on Windows elevated windows.',
  },
  {
    name: 'Terminal',
    icon: Terminal,
    snippet: 'git commit -m "enable Vulkan acceleration for local ASR"',
  },
  {
    name: 'Discord',
    icon: MessageSquare,
    snippet: 'Just shipped 101 languages offline—no cloud key needed.',
  },
  {
    name: 'Docs',
    icon: Layers,
    snippet: 'Section 2: Custom Dictionary rules run before final insertion.',
  },
];

export const TalkIntoBand: React.FC = () => {
  const reduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced || paused) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % APPS.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [reduced, paused]);

  const activeApp = APPS[activeIdx];

  return (
    <section className="py-10 sm:py-14">
      <div
        className="mx-auto max-w-[1120px] px-4 sm:px-6"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="relative overflow-hidden rounded-[28px] border border-line bg-gradient-to-br from-[#EEF6F5] via-surface to-[#F3F6F8] p-7 shadow-[0_20px_50px_rgba(11,12,15,0.05)] sm:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Dynamic Headline */}
            <div className="lg:col-span-6">
              <h2 className="font-display text-4xl leading-[1.04] tracking-[-0.03em] text-fg sm:text-6xl">
                Talk into{' '}
                <span className="inline-flex items-baseline text-teal-text">
                  <span>{activeApp.name}</span>
                  <span
                    className="ml-1 inline-block h-[0.8em] w-[3px] translate-y-[0.06em] rounded-full bg-teal voca-dot"
                    aria-hidden="true"
                  />
                </span>
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-muted sm:text-lg">
                Press your shortcut and speak. Voca pastes clean text right where your cursor
                is—no browser extensions, no plugins, no focus stealing.
              </p>
            </div>

            {/* Right Interactive App Grid + Live Preview Pill */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-line-strong/80 bg-surface/90 p-4 shadow-[0_12px_32px_rgba(11,12,15,0.06)] backdrop-blur-sm sm:p-5">
                <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
                  <span className="font-mono text-[11px] font-medium text-teal-text">
                    Active window: {activeApp.name}
                  </span>
                  <div className="origin-right scale-[0.76]">
                    <Pill state="listening" />
                  </div>
                </div>
                <p className="mt-3 min-h-[3.2rem] text-sm leading-relaxed text-fg sm:text-[15px]">
                  “{activeApp.snippet}”
                </p>
              </div>

              <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-2.5">
                {APPS.map((app, idx) => {
                  const Icon = app.icon;
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={app.name}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      onMouseEnter={() => setActiveIdx(idx)}
                      className={`flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border px-2 py-3 text-center transition-all ${
                        active
                          ? 'border-teal/50 bg-surface text-fg shadow-[0_8px_20px_rgba(0,184,156,0.12)] -translate-y-0.5'
                          : 'border-line bg-surface/65 text-muted hover:border-line-strong hover:text-fg'
                      }`}
                    >
                      <Icon
                        size={17}
                        className={active ? 'text-teal-text' : 'text-muted'}
                        aria-hidden="true"
                      />
                      <span className="text-[11px] font-medium">{app.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
