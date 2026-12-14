import React, { useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';

const SPEAK_WPM = 145;

export const SpeedCalculatorSection: React.FC = () => {
  const [typingWpm, setTypingWpm] = useState(42);
  const [sampleInput, setSampleInput] = useState('');
  const startTimeRef = useRef<number | null>(null);

  const multiplier = (SPEAK_WPM / typingWpm).toFixed(1);
  // Based on writing ~1,200 words/day: time saved per week in minutes
  const typingMinutesWeek = (1200 * 5) / typingWpm;
  const speakingMinutesWeek = (1200 * 5) / SPEAK_WPM;
  const hoursSavedMonth = (((typingMinutesWeek - speakingMinutesWeek) * 4) / 60).toFixed(1);

  const handleSampleChange = (val: string) => {
    setSampleInput(val);
    if (!val.trim()) {
      startTimeRef.current = null;
      return;
    }
    const now = performance.now();
    if (startTimeRef.current === null) {
      startTimeRef.current = now;
      return;
    }
    const elapsedMin = (now - startTimeRef.current) / 60000;
    if (elapsedMin > 0.025 && val.length >= 12) {
      const wordsTyped = val.length / 5;
      const measured = Math.round(Math.min(115, Math.max(20, wordsTyped / elapsedMin)));
      setTypingWpm(measured);
    }
  };

  const resetTest = () => {
    setSampleInput('');
    startTimeRef.current = null;
    setTypingWpm(42);
  };

  const typingPct = Math.min(100, Math.round((typingWpm / SPEAK_WPM) * 100));

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Copy & Interactive Controls */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-4xl leading-[1.03] tracking-[-0.03em] text-fg sm:text-6xl">
              How fast do you type?
              <br />
              <span className="text-subtle">Let’s find out.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Most people type around 40–50 WPM and speak naturally around 145 WPM. Drag your
              typing pace or test it live below.
            </p>

            {/* Slider */}
            <div className="mt-7">
              <div className="flex items-center justify-between text-xs font-medium text-muted">
                <label htmlFor="wpm-slider">Your typing speed</label>
                <span className="font-mono text-sm font-semibold text-fg">{typingWpm} WPM</span>
              </div>
              <input
                id="wpm-slider"
                type="range"
                min={25}
                max={110}
                step={1}
                value={typingWpm}
                onChange={(e) => setTypingWpm(Number(e.target.value))}
                className="mt-2.5 h-2 w-full cursor-pointer appearance-none rounded-full bg-raised accent-teal"
              />
            </div>

            {/* Live mini typing test */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs text-subtle">
                <label htmlFor="live-wpm-input">Or type a quick sentence to measure</label>
                {sampleInput && (
                  <button
                    type="button"
                    onClick={resetTest}
                    className="inline-flex cursor-pointer items-center gap-1 text-teal-text hover:underline"
                  >
                    <RotateCcw size={11} aria-hidden="true" />
                    Reset
                  </button>
                )}
              </div>
              <input
                id="live-wpm-input"
                type="text"
                value={sampleInput}
                onChange={(e) => handleSampleChange(e.target.value)}
                placeholder="Start typing here to update your WPM…"
                className="mt-2 h-11 w-full rounded-xl border border-line bg-surface px-3.5 text-sm text-fg placeholder:text-subtle outline-none transition-colors focus:border-teal"
              />
            </div>
          </div>

          {/* Right Comparison Card */}
          <div className="lg:col-span-7">
            <div className="rounded-[26px] border border-line bg-surface p-7 shadow-[0_20px_50px_rgba(11,12,15,0.06)] sm:p-9">
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-6">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                    Speaking vs. Keyboard
                  </span>
                  <div className="mt-1 font-display text-4xl tracking-[-0.02em] text-fg sm:text-5xl">
                    {multiplier}× faster
                  </div>
                </div>
                <div className="rounded-2xl border border-line bg-bg px-4 py-2.5 text-right">
                  <div className="font-mono text-lg font-semibold text-teal-text">
                    ~{hoursSavedMonth} hrs
                  </div>
                  <div className="text-[11px] text-subtle">saved per month</div>
                </div>
              </div>

              <div className="mt-7 space-y-6">
                {/* Speaking Bar */}
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-fg">Speaking with Voca</span>
                    <span className="font-mono text-sm font-semibold text-teal-text">
                      {SPEAK_WPM} WPM
                    </span>
                  </div>
                  <div className="mt-2.5 h-3.5 w-full overflow-hidden rounded-full bg-raised">
                    <div className="h-full w-full rounded-full bg-gradient-to-r from-[#00B89C] to-[#2CE6C8]" />
                  </div>
                </div>

                {/* Typing Bar */}
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-muted">Typing on a keyboard</span>
                    <span className="font-mono text-sm text-muted">{typingWpm} WPM</span>
                  </div>
                  <div className="mt-2.5 h-3.5 w-full overflow-hidden rounded-full bg-raised">
                    <div
                      className="h-full rounded-full bg-line-strong transition-all duration-200"
                      style={{ width: `${typingPct}%` }}
                    />
                  </div>
                </div>
              </div>

              <p className="mt-6 text-xs text-subtle">
                Voca tracks your real speaking WPM, daily streak, and time saved locally inside
                Insights—stored only in your own SQLite file.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
