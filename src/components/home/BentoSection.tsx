import React, { useEffect, useState } from 'react';
import { ArrowRight, Globe2, Keyboard, Sparkles, VolumeX, Cpu } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Link } from '../../router';

const GREETINGS = ['Hello', 'العربية', 'Español', '日本語', 'Français', 'हिन्दी', '中文', 'Deutsch'];

const SAMPLE_MODELS = [
  { name: 'Qwen3-ASR 0.6B', tag: 'Audio-LLM', score: '91' },
  { name: 'Whisper Large v3 Turbo', tag: '101 langs', score: '93' },
  { name: 'Moonshine Streaming', tag: 'Live preview', score: '90' },
];

export const BentoSection: React.FC = () => {
  const reduced = useReducedMotion();
  const [greetIdx, setGreetIdx] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setGreetIdx((prev) => (prev + 1) % GREETINGS.length);
    }, 1800);
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="text-center">
          <h2 className="font-display text-4xl leading-[1.03] tracking-[-0.03em] text-fg sm:text-6xl">
            The little things, <span className="text-subtle">done right.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Every part of Voca is built for everyday desktop dictation without friction or
            subscriptions.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-6">
          {/* Card 1: Dictionary */}
          <div className="flex flex-col justify-between rounded-3xl border border-line bg-surface p-6 md:col-span-2">
            <div className="rounded-2xl border border-line bg-bg p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-subtle">voka</span>
                <ArrowRight size={13} className="text-teal-text" aria-hidden="true" />
                <span className="font-semibold text-fg">Voca</span>
              </div>
              <div className="mt-2.5 flex items-center justify-between border-t border-line pt-2.5 text-xs">
                <span className="font-mono text-subtle">inside page</span>
                <ArrowRight size={13} className="text-teal-text" aria-hidden="true" />
                <span className="font-semibold text-fg">Insights page</span>
              </div>
              <div className="mt-2.5 flex items-center justify-between border-t border-line pt-2.5 text-xs">
                <span className="rounded-full bg-raised px-2 py-0.5 font-mono text-[10px] text-muted">
                  Custom Word
                </span>
                <span className="font-semibold text-fg">Silero VAD</span>
              </div>
            </div>
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-fg">Personal Dictionary</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Teach Voca names, acronyms, and automatic spelling fixes longest-phrase-first.
              </p>
            </div>
          </div>

          {/* Card 2: Smart Shortcuts */}
          <div className="flex flex-col justify-between rounded-3xl border border-line bg-surface p-6 md:col-span-2">
            <div className="flex min-h-[126px] flex-col items-center justify-center gap-3 rounded-2xl border border-line bg-bg p-4">
              <div className="flex items-center gap-1.5">
                {['Ctrl', 'Shift', 'Space'].map((k) => (
                  <kbd
                    key={k}
                    className="rounded-lg border border-line-strong bg-surface px-2.5 py-1 font-mono text-xs text-fg shadow-[inset_0_-2px_0_rgba(11,12,15,0.08)]"
                  >
                    {k}
                  </kbd>
                ))}
              </div>
              <span className="text-[11px] text-subtle">
                Or single modifier keys: <span className="font-mono text-fg">Right Alt</span>,{' '}
                <span className="font-mono text-fg">Option</span>,{' '}
                <span className="font-mono text-fg">Fn</span>
              </span>
            </div>
            <div className="mt-6">
              <div className="flex items-center gap-2">
                <Keyboard size={16} className="text-teal-text" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-fg">Hold or tap to talk</h3>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Smart mode lets you hold for quick replies or tap once for hands-free capture.
              </p>
            </div>
          </div>

          {/* Card 3: Silero VAD */}
          <div className="flex flex-col justify-between rounded-3xl border border-line bg-surface p-6 md:col-span-2">
            <div className="flex min-h-[126px] items-center justify-center gap-1.5 rounded-2xl border border-line bg-bg px-4">
              {[18, 28, 44, 62, 34, 10, 10, 52, 68, 40, 22, 10, 46, 26].map((h, idx) => (
                <span
                  key={idx}
                  className={`w-1.5 rounded-full ${
                    h > 12 ? 'bg-teal' : 'bg-line-strong'
                  }`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="mt-6">
              <div className="flex items-center gap-2">
                <VolumeX size={16} className="text-teal-text" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-fg">Silero VAD v6.2 bundled</h3>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Trims silence before transcription so background pauses never produce phantom words.
              </p>
            </div>
          </div>

          {/* Card 4: 101 Languages */}
          <div className="flex flex-col justify-between rounded-3xl border border-line bg-surface p-6 md:col-span-2">
            <div className="flex min-h-[126px] flex-col items-center justify-center rounded-2xl border border-line bg-bg p-4 text-center">
              <span className="font-display text-4xl text-fg">{GREETINGS[greetIdx]}</span>
              <span className="mt-1 font-mono text-[11px] text-teal-text">
                101 languages supported
              </span>
            </div>
            <div className="mt-6">
              <div className="flex items-center gap-2">
                <Globe2 size={16} className="text-teal-text" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-fg">100+ languages</h3>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Includes RTL Arabic &amp; Hebrew, CJK, European, and automatic language detection.
              </p>
            </div>
          </div>

          {/* Card 5: 24 Offline Models */}
          <div className="flex flex-col justify-between rounded-3xl border border-line bg-surface p-6 md:col-span-2">
            <div className="space-y-2 rounded-2xl border border-line bg-bg p-3.5">
              {SAMPLE_MODELS.map((m) => (
                <div
                  key={m.name}
                  className="flex items-center justify-between gap-2 text-xs"
                >
                  <span className="truncate font-medium text-fg">{m.name}</span>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="rounded bg-surface px-1.5 py-0.5 font-mono text-[10px] text-subtle border border-line">
                      {m.tag}
                    </span>
                    <span className="font-mono font-semibold text-teal-text">{m.score}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <div className="flex items-center gap-2">
                <Cpu size={16} className="text-teal-text" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-fg">24 local models</h3>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Audio-LLM, TDT Streaming, Whisper GGUF, and CTC models scored 0–100 for your setup.
              </p>
            </div>
          </div>

          {/* Card 6: Optional AI Polish */}
          <div className="flex flex-col justify-between rounded-3xl border border-line bg-surface p-6 md:col-span-2">
            <div className="flex min-h-[126px] flex-col justify-between rounded-2xl border border-line bg-bg p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-fg">AI Polish (BYO Key)</span>
                <span className="rounded-full border border-line bg-surface px-2.5 py-0.5 font-mono text-[10px] text-subtle">
                  Off by default
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['Groq', 'OpenAI', 'Gemini', 'OpenRouter', 'Custom'].map((p) => (
                  <span
                    key={p}
                    className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[10px] text-muted"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-6">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-teal-text" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-fg">Optional cloud polish</h3>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Plug in your own key for email or bullet formatting, with instant local fallback.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/about"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-fg"
          >
            Explore how Voca is built under the hood <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};
