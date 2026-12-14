import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AcousticBlossomLogo } from '../AcousticBlossomLogo';

const SCENARIOS = [
  {
    id: 'message',
    label: 'Quick message',
    said: [
      { text: 'hey ', filler: false },
      { text: 'um ', filler: true },
      { text: 'can you check the ', filler: false },
      { text: 'inside page ', fix: 'Insights page' },
      { text: 'for the ', filler: false },
      { text: 'uh ', filler: true },
      { text: 'new ', filler: false },
      { text: 'voka ', fix: 'Voca' },
      { text: 'numbers', filler: false },
    ],
    typed: 'Hey, can you check the Insights page for the new Voca numbers?',
  },
  {
    id: 'email',
    label: 'Work email',
    said: [
      { text: 'so ', filler: true },
      { text: 'hi team ', filler: false },
      { text: 'like ', filler: true },
      { text: 'we ', filler: false },
      { text: 'pushed ', filler: false },
      { text: 'silero vad ', fix: 'Silero VAD' },
      { text: 'updates and ', filler: false },
      { text: 'uh ', filler: true },
      { text: 'windows signing is done', filler: false },
    ],
    typed: 'Hi team, we pushed Silero VAD updates and Windows signing is done.',
  },
  {
    id: 'code',
    label: 'Code note',
    said: [
      { text: 'um ', filler: true },
      { text: 'todo ', fix: 'TODO:' },
      { text: 'preload ', filler: false },
      { text: 'qwen three ', fix: 'Qwen3-ASR' },
      { text: 'weights ', filler: false },
      { text: 'uh ', filler: true },
      { text: 'before ', filler: false },
      { text: 'first shortcut press', filler: false },
    ],
    typed: 'TODO: preload Qwen3-ASR weights before first shortcut press.',
  },
  {
    id: 'recap',
    label: 'Meeting recap',
    said: [
      { text: 'okay so ', filler: true },
      { text: 'three things ', filler: false },
      { text: 'first ', filler: false },
      { text: 'keep audio local ', filler: false },
      { text: 'um ', filler: true },
      { text: 'second verify ', filler: false },
      { text: 'sha two fifty six ', fix: 'SHA-256' },
      { text: 'hashes', filler: false },
    ],
    typed: 'Three things: first, keep audio local; second, verify SHA-256 hashes.',
  },
];

export const MessyToCleanSection: React.FC = () => {
  const [activeId, setActiveId] = useState(SCENARIOS[0].id);
  const current = SCENARIOS.find((s) => s.id === activeId) ?? SCENARIOS[0];

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="text-center">
          <h2 className="font-display text-4xl leading-[1.03] tracking-[-0.03em] text-fg sm:text-6xl">
            Say it messy. <span className="text-subtle">Get it clean.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Speak naturally with pauses, stutters, or shorthand. Voca removes filler words and
            applies your Dictionary rules automatically.
          </p>

          {/* Scenario Selector Pills */}
          <div className="mt-7 inline-flex flex-wrap justify-center gap-1.5 rounded-full border border-line bg-surface p-1.5 shadow-xs">
            {SCENARIOS.map((s) => {
              const active = s.id === current.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveId(s.id)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                    active ? 'bg-fg text-surface' : 'text-muted hover:text-fg'
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Before / After Comparison Cards */}
        <div className="relative mt-10 grid items-stretch gap-5 md:grid-cols-2 md:gap-8">
          {/* Left: Raw speech */}
          <div className="flex flex-col justify-between rounded-3xl border border-line bg-surface p-7 sm:p-9">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-muted">
                  <span className="h-2 w-2 rounded-full bg-rose voca-dot" aria-hidden="true" />
                  What you said
                </span>
                <span className="rounded-full bg-raised px-2.5 py-0.5 font-mono text-[10px] text-subtle">
                  Raw mic input
                </span>
              </div>

              <p className="mt-6 text-xl leading-relaxed text-muted sm:text-2xl">
                “
                {current.said.map((chunk, idx) =>
                  chunk.filler ? (
                    <span
                      key={idx}
                      className="text-subtle line-through decoration-rose/70 decoration-2"
                    >
                      {chunk.text}
                    </span>
                  ) : chunk.fix ? (
                    <span
                      key={idx}
                      className="underline decoration-teal/65 decoration-wavy underline-offset-4"
                      title={`Dictionary rule → ${chunk.fix}`}
                    >
                      {chunk.text}
                    </span>
                  ) : (
                    <span key={idx}>{chunk.text}</span>
                  )
                )}
                ”
              </p>
            </div>

            <p className="mt-6 text-xs text-subtle">
              Fillers stripped · Custom Dictionary phrases matched longest-first
            </p>
          </div>

          {/* Center Bridge Badge */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:flex absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-full border border-line-strong bg-surface px-3 py-2 shadow-[0_12px_30px_rgba(11,12,15,0.10)]"
          >
            <AcousticBlossomLogo size={20} variant="light" animated={false} />
            <ArrowRight size={13} className="text-teal-text" />
          </div>

          {/* Right: Clean typed output */}
          <div className="flex flex-col justify-between rounded-3xl border border-teal/35 bg-gradient-to-br from-surface to-[#F2FAF8] p-7 shadow-[0_16px_48px_rgba(0,184,156,0.08)] sm:p-9">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-teal-text">
                  <span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" />
                  What Voca typed
                </span>
                <span className="rounded-full bg-[#00B89C]/12 px-2.5 py-0.5 font-mono text-[10px] font-medium text-teal-text">
                  Ready to send
                </span>
              </div>

              <p className="mt-6 font-display text-3xl leading-[1.22] tracking-[-0.015em] text-fg sm:text-[34px]">
                {current.typed}
              </p>
            </div>

            <p className="mt-6 text-xs text-muted">
              Punctuated &amp; pasted directly into your active window
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
