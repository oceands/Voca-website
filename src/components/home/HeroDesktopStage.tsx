import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { useDetectedOS } from '../../hooks/useDetectedOS';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Pill } from '../Pill';

type Token = [raw: string, clean: string | null];

const words = (...list: (string | [string, string | null])[]): Token[] =>
  list.map((w) => (typeof w === 'string' ? [w, w] : w));

const EXAMPLES = [
  {
    id: 'chat',
    label: 'Chat',
    appTitle: '#product-launch — Team Chat',
    tokens: words(
      ['so', null],
      ['um', null],
      ['the', 'The'],
      'new',
      ['voka', 'Voca'],
      'build',
      ['uh', null],
      'ships',
      'on',
      ['friday', 'Friday.']
    ),
  },
  {
    id: 'email',
    label: 'Email',
    appTitle: 'New Message — Release Update',
    tokens: words(
      ['hi', 'Hi'],
      ['all', 'all,'],
      ['uh', null],
      'check',
      'the',
      ['inside', 'Insights'],
      ['page', 'page—'],
      ['um', null],
      'v1.0',
      'is',
      ['ready', 'ready.']
    ),
  },
  {
    id: 'code',
    label: 'Code',
    appTitle: 'models.rs — Editor',
    tokens: words(
      ['um', null],
      ['cache', '// Cache'],
      'the',
      ['24', '24'],
      'local',
      'models',
      ['uh', null],
      'on',
      'startup'
    ),
  },
  {
    id: 'notes',
    label: 'Notes',
    appTitle: 'Daily Notes — Local',
    tokens: words(
      ['so', null],
      ['summarize', 'Summarize'],
      'voice',
      ['uh', null],
      'notes',
      'into',
      'bullet',
      ['points', 'points.']
    ),
  },
];

type Phase = 'listening' | 'striking' | 'typed';

export const HeroDesktopStage: React.FC = () => {
  const reduced = useReducedMotion();
  const os = useDetectedOS();
  const modKey = os === 'macos' ? '⌘' : 'Ctrl';

  const [active, setActive] = useState(0);
  const [run, setRun] = useState(0);
  const [shown, setShown] = useState(reduced ? EXAMPLES[0].tokens.length : 0);
  const [phase, setPhase] = useState<Phase>(reduced ? 'typed' : 'listening');
  const rootRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(false);

  const example = EXAMPLES[active];

  const triggerExample = (idx: number) => {
    setActive(idx);
    setRun((r) => r + 1);
  };

  useEffect(() => {
    if (reduced) {
      setShown(example.tokens.length);
      setPhase('typed');
      return;
    }

    setShown(0);
    setPhase('listening');
    const len = example.tokens.length;
    const end = len * 175;
    const timers = example.tokens.map((_, i) =>
      window.setTimeout(() => setShown(i + 1), i * 175)
    );
    timers.push(window.setTimeout(() => setPhase('striking'), end + 280));
    timers.push(window.setTimeout(() => setPhase('typed'), end + 880));
    timers.push(
      window.setTimeout(() => {
        setActive((prev) => (prev + 1) % EXAMPLES.length);
        setRun((r) => r + 1);
      }, end + 3400)
    );

    return () => timers.forEach(window.clearTimeout);
  }, [active, run, reduced, example.tokens.length]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      visibleRef.current = entry.isIntersecting;
    });
    if (rootRef.current) observer.observe(rootRef.current);

    const onKey = (e: KeyboardEvent) => {
      if (!visibleRef.current || e.repeat || !(e.ctrlKey && e.shiftKey && e.code === 'Space')) {
        return;
      }
      e.preventDefault();
      setRun((r) => r + 1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      observer.disconnect();
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const pillState =
    phase === 'listening'
      ? 'listening'
      : phase === 'striking'
        ? 'transcribing'
        : 'idle';

  return (
    <div ref={rootRef} className="mx-auto mt-12 w-full max-w-[920px]">
      {/* Organic Pearl + Teal Mist Backdrop Frame (Image 2 hero centerpiece) */}
      <div className="relative rounded-[28px] border border-line bg-gradient-to-br from-[#EAF4F2] via-[#F4F7F9] to-[#E6EFEF] p-4 shadow-[0_24px_70px_rgba(11,12,15,0.08)] sm:p-8 md:p-10">
        {/* Desktop App Window */}
        <div className="relative overflow-hidden rounded-[20px] border border-line-strong/80 bg-surface shadow-[0_24px_60px_rgba(11,12,15,0.12)]">
          {/* Window Chrome */}
          <div className="flex items-center justify-between border-b border-line bg-raised/55 px-4 py-3 sm:px-5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#CBD2DE]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#CBD2DE]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#CBD2DE]" />
            </div>
            <span className="font-mono text-[11px] font-medium text-subtle">
              {example.appTitle}
            </span>
            <span className="rounded-full bg-surface px-2.5 py-0.5 font-mono text-[10px] text-teal-text border border-line">
              {phase === 'typed' ? 'Inserted' : phase === 'striking' ? 'Cleaning' : 'Listening'}
            </span>
          </div>

          {/* Interactive Voice-to-Text Stage */}
          <div
            id="hero-demo-panel"
            role="tabpanel"
            aria-labelledby={`hero-tab-${example.id}`}
            data-kind={example.id}
            className="flex min-h-[210px] flex-col justify-between px-6 pt-8 pb-12 text-left sm:min-h-[240px] sm:px-10 sm:pt-10"
          >
            <p className="vd-text text-[28px] leading-[1.35] sm:text-[38px]" aria-hidden="true">
              <span className={`vd-${phase}`}>
                {example.tokens
                  .slice(0, phase === 'listening' ? shown : example.tokens.length)
                  .map(([raw, clean], i) => (
                    <span
                      key={`${example.id}-${run}-${i}`}
                      className={`vd-word vd-in voca-fade-up${
                        clean === null ? ' vd-filler' : ''
                      }`}
                    >
                      {phase === 'typed' && clean !== null ? clean : raw}
                    </span>
                  ))}
              </span>
              <span className="ml-0.5 inline-block h-[0.9em] w-[2px] translate-y-[0.12em] bg-teal voca-dot" />
            </p>

            <p className="vd-sr">
              {example.tokens
                .map(([, clean]) => clean)
                .filter(Boolean)
                .join(' ')}
            </p>

            <div className="mt-6 flex items-center justify-between text-xs text-subtle">
              <span>
                {phase === 'typed'
                  ? 'Fillers removed · Dictionary rules applied'
                  : phase === 'striking'
                    ? 'Removing hesitations & fixing spelling…'
                    : 'Speaking into active window…'}
              </span>
              <span className="hidden font-mono sm:inline">On-device · 0 ms cloud latency</span>
            </div>
          </div>
        </div>

        {/* Floating Voca Dictation Pill Docked at Bottom Center */}
        <div className="relative z-10 -mt-5 flex justify-center">
          <Pill state={pillState} />
        </div>
      </div>

      {/* Tactile Switcher & Shortcut Controls Below Stage */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        <div
          role="tablist"
          aria-label="Choose app context"
          className="inline-flex flex-wrap items-center gap-1 rounded-full border border-line bg-surface p-1 shadow-[0_2px_10px_rgba(11,12,15,0.04)]"
        >
          {EXAMPLES.map((item, idx) => {
            const selected = idx === active;
            return (
              <button
                key={item.id}
                id={`hero-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="hero-demo-panel"
                onClick={() => triggerExample(idx)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  selected
                    ? 'bg-fg text-surface shadow-sm'
                    : 'text-muted hover:text-fg'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-2 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-fg"
        >
          <RotateCcw size={13} aria-hidden="true" />
          Replay
        </button>

        <span className="hidden items-center gap-1 text-xs text-subtle sm:inline-flex">
          <kbd className="rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[11px] text-muted">
            {modKey}
          </kbd>
          <kbd className="rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[11px] text-muted">
            Shift
          </kbd>
          <kbd className="rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[11px] text-muted">
            Space
          </kbd>
        </span>
      </div>
    </div>
  );
};
