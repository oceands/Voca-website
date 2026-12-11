import React, { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Pill } from './Pill';

/**
 * Hero centerpiece: shows what Voca does instead of describing it.
 * Rambling speech streams in, then lands in the text field cleaned up
 * (fillers removed, Dictionary correction "voka → Voca" applied).
 */
const RAW = 'so um the new voka build uh ships on friday'.split(' ');
const FILLERS = new Set(['so', 'um', 'uh']);
const CLEAN = 'The new Voca build ships on Friday.';

type Phase = 'idle' | 'listening' | 'transcribing' | 'done';

export const SpeechDemo: React.FC = () => {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>(reduced ? 'done' : 'idle');
  const [count, setCount] = useState(reduced ? RAW.length : 0);

  useEffect(() => {
    if (reduced) {
      setPhase('done');
      setCount(RAW.length);
      return;
    }
    let t: number;
    if (phase === 'idle') {
      t = window.setTimeout(() => {
        setCount(0);
        setPhase('listening');
      }, 1200);
    } else if (phase === 'listening') {
      t =
        count < RAW.length
          ? window.setTimeout(() => setCount((c) => c + 1), 260)
          : window.setTimeout(() => setPhase('transcribing'), 500);
    } else if (phase === 'transcribing') {
      t = window.setTimeout(() => setPhase('done'), 900);
    } else {
      t = window.setTimeout(() => setPhase('idle'), 3600);
    }
    return () => window.clearTimeout(t);
  }, [phase, count, reduced]);

  const pillState = phase === 'listening' ? 'listening' : phase === 'transcribing' ? 'transcribing' : 'idle';

  return (
    <div className="relative mx-auto w-full max-w-[720px]">
      {/* A minimal "any app" message composer */}
      <div className="overflow-hidden rounded-3xl border border-line bg-surface">
        <div className="flex items-center gap-3 border-b border-line px-6 py-4">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-raised text-xs font-semibold text-muted">
            M
          </span>
          <span className="text-sm text-muted">Message to Marcus</span>
        </div>

        <div className="min-h-[148px] px-6 py-7 sm:min-h-[164px] sm:px-8">
          {phase === 'done' ? (
            <p className="voca-fade-up text-xl leading-relaxed text-fg sm:text-2xl">
              {CLEAN}
              <span className="ml-0.5 inline-block h-6 w-[2px] translate-y-1 bg-teal-text voca-dot" />
            </p>
          ) : phase === 'idle' ? (
            <p className="text-xl leading-relaxed text-subtle sm:text-2xl">
              <span className="inline-block h-6 w-[2px] translate-y-1 bg-muted voca-dot" />
            </p>
          ) : (
            <p
              className={`text-xl leading-relaxed sm:text-2xl ${
                phase === 'transcribing' ? 'opacity-50' : ''
              } transition-opacity`}
              aria-live="off"
            >
              {RAW.slice(0, count).map((w, i) => (
                <span
                  key={i}
                  className={`voca-fade-up mr-[0.28em] inline-block ${
                    FILLERS.has(w)
                      ? 'text-subtle line-through decoration-rose/70'
                      : w === 'voka'
                        ? 'text-muted underline decoration-teal/60 decoration-wavy underline-offset-4'
                        : 'text-muted'
                  }`}
                >
                  {w}
                </span>
              ))}
            </p>
          )}
        </div>
      </div>

      {/* Floating pill, docked bottom-center like the real app */}
      <div className="absolute inset-x-0 -bottom-5 flex justify-center">
        <Pill state={pillState} />
      </div>

      <p className="sr-only">
        Example: you say “so um the new voka build uh ships on friday” and Voca types “{CLEAN}”
      </p>
    </div>
  );
};
