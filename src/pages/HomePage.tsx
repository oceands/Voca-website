import React, { useState } from 'react';
import { ArrowRight, ChevronDown, LockKeyhole, ShieldCheck } from 'lucide-react';
import { DownloadButton } from '../components/DownloadButton';
import { BentoSection } from '../components/home/BentoSection';
import { HeroDesktopStage } from '../components/home/HeroDesktopStage';
import { MessyToCleanSection } from '../components/home/MessyToCleanSection';
import { SpeedCalculatorSection } from '../components/home/SpeedCalculatorSection';
import { TalkIntoBand } from '../components/home/TalkIntoBand';
import { Container, Screen } from '../components/ui';
import { GITHUB_REPO_URL } from '../config/releases';
import { useDetectedOS } from '../hooks/useDetectedOS';
import { Link, useDocumentTitle } from '../router';

const FAQS = [
  {
    q: 'Is Voca really free with no word limit?',
    a: 'Yes. Voca is 100% free and MIT open source. There is no account, no trial countdown, and no cap on how much you dictate.',
  },
  {
    q: 'Does my audio or text ever leave my computer?',
    a: 'No. Local speech recognition runs entirely on your CPU or GPU (Vulkan on Windows, Metal on macOS). Audio, preferences, and SQLite history stay on disk unless you explicitly enable optional BYO AI Polish.',
  },
  {
    q: 'Which apps does Voca work in?',
    a: 'Any desktop application where you can type—Slack, Gmail, VS Code, Notion, Linear, Terminal, Word, browsers, and more. Press your global shortcut and Voca pastes cleanly without stealing window focus.',
  },
  {
    q: 'How do I choose from the 24 models?',
    a: 'During first-run setup, Voca ranks models 0–100 for your chosen languages and hardware. You can also preview recommendations anytime on the Download page.',
  },
  {
    q: 'Can I add custom terms or fix repeated misspellings?',
    a: 'Yes. Add project names or acronyms in Dictionary, or create Misspelling Corrections (like voka → Voca) that rewrite phrases automatically before pasting.',
  },
];

export const HomePage: React.FC = () => {
  useDocumentTitle(
    'Voca — Stop typing. Start saying it.',
    'Voca turns speech into clean text in any desktop app. Free, open-source voice typing with 24 local models, 101 languages, and no subscription.'
  );

  const detectedOs = useDetectedOS();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* 1. High-Converting Centered Hero + Desktop Stage */}
      <section className="home-hero relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24">
        <Container className="flex flex-col items-center text-center">
          <p className="hero-kicker inline-flex items-center gap-2 rounded-full border border-line bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-muted shadow-2xs">
            <span className="hero-kicker-dot" aria-hidden="true" />
            Free &amp; open-source · 24 offline models · 101 languages
          </p>

          <h1 className="font-display mt-6 max-w-4xl text-[54px] leading-[0.95] tracking-[-0.035em] text-fg sm:text-[78px] lg:text-[92px]">
            Stop typing.
            <br />
            <span className="text-subtle">Start saying it.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Hold a shortcut, speak naturally, and watch clean text land in any app—100% locally,
            with zero subscriptions.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3">
            <DownloadButton showAlternate />
          </div>

          <HeroDesktopStage />
        </Container>
      </section>

      {/* 2. Dynamic "Talk into [App]" Band */}
      <TalkIntoBand />

      {/* 3. Interactive "Say it messy. Get it clean." */}
      <MessyToCleanSection />

      {/* 4. Interactive Typing vs. Speaking Calculator */}
      <SpeedCalculatorSection />

      {/* 5. 6-Card Feature Bento ("The little things, done right.") */}
      <BentoSection />

      {/* 6. Privacy & Zero-Paywall Statement Card */}
      <section className="py-12 sm:py-16">
        <Container>
          <div className="relative overflow-hidden rounded-[28px] border border-line bg-gradient-to-br from-surface via-[#F6FAF9] to-[#ECF5F3] p-8 shadow-[0_24px_60px_rgba(11,12,15,0.06)] sm:p-14">
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-teal-text">
                  <LockKeyhole size={14} aria-hidden="true" />
                  Private &amp; paywall-free
                </p>
                <h2 className="font-display mt-4 text-4xl leading-[0.98] tracking-[-0.03em] text-fg sm:text-6xl lg:text-[68px]">
                  Nobody keeps your voice.{' '}
                  <span className="text-subtle">Not even us.</span>
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                  Transcription doesn’t need to hide behind a monthly bill or upload your microphone
                  to someone else’s server. Audio, weights, and history stay on your machine.
                </p>
              </div>

              <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
                <div className="flex flex-wrap gap-2 lg:justify-end">
                  {['$0 forever', 'MIT open source', 'SHA-256 weights', 'No account'].map(
                    (badge) => (
                      <span
                        key={badge}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11px] font-medium text-fg"
                      >
                        <ShieldCheck size={12} className="text-teal-text" aria-hidden="true" />
                        {badge}
                      </span>
                    )
                  )}
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-5 text-sm font-medium">
                  <Link
                    to="/privacy"
                    className="inline-flex items-center gap-1.5 text-fg hover:text-teal-text"
                  >
                    Privacy policy <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <a
                    href={GITHUB_REPO_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-muted hover:text-fg"
                  >
                    Inspect on GitHub <ArrowRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 7. Platform Showcase (Windows & macOS) */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="text-center">
            <h2 className="font-display text-4xl leading-[1.03] tracking-[-0.03em] text-fg sm:text-6xl">
              One voice. <span className="text-subtle">Windows &amp; macOS.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-muted sm:text-lg">
              Native builds for Windows (x64 &amp; ARM64) and macOS (Apple Silicon &amp; Intel)
              with GPU acceleration.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              {
                os: 'windows' as const,
                title: 'Windows 10 / 11',
                meta: 'x64 & ARM64 · Vulkan GPU / CPU · .exe & .msi',
                img: '/brand/screens/home-light.png',
                alt: 'Voca desktop workspace on Windows in Pearl light theme',
              },
              {
                os: 'macos' as const,
                title: 'macOS 13+',
                meta: 'Apple Silicon & Intel · Metal GPU · .dmg',
                img: '/brand/screens/models-light.png',
                alt: 'Voca 24 offline models view in Pearl light theme',
              },
            ].map((card) => {
              const isMatch = detectedOs === card.os;
              return (
                <div
                  key={card.os}
                  className={`flex flex-col justify-between overflow-hidden rounded-3xl border bg-surface transition-colors ${
                    isMatch
                      ? 'border-teal/50 shadow-[0_20px_50px_rgba(0,184,156,0.10)]'
                      : 'border-line'
                  }`}
                >
                  <div className="p-7 pb-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-3xl text-fg">{card.title}</h3>
                      {isMatch && (
                        <span className="rounded-full bg-[#00B89C]/12 px-3 py-1 text-xs font-semibold text-teal-text">
                          Detected OS
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 font-mono text-xs text-subtle">{card.meta}</p>
                    <Link
                      to="/download"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-fg hover:text-teal-text"
                    >
                      Download for {card.os === 'windows' ? 'Windows' : 'macOS'}{' '}
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="border-t border-line bg-bg/60 px-5 pt-4">
                    <Screen crop src={card.img} alt={card.alt} className="rounded-b-none border-b-0" />
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 8. Interactive FAQ Accordion */}
      <section className="border-t border-line py-20 sm:py-24">
        <Container className="max-w-3xl">
          <div className="text-center">
            <h2 className="font-display text-4xl tracking-[-0.025em] text-fg sm:text-5xl">
              Questions
            </h2>
            <p className="mt-2 text-sm text-muted">
              Everything you need to know before installing Voca.
            </p>
          </div>

          <div className="mt-10 divide-y divide-line rounded-3xl border border-line bg-surface">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left text-[15px] font-semibold text-fg transition-colors hover:text-teal-text"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={17}
                      className={`shrink-0 text-subtle transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-teal-text' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-muted">{item.a}</div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-6 text-center">
            <Link
              to="/docs/faq"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-fg"
            >
              Read all FAQs in Docs <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      {/* 9. Pre-Footer High-Converting CTA Banner */}
      <section className="pb-20 pt-4 sm:pb-28">
        <Container>
          <div className="relative overflow-hidden rounded-[28px] border border-line bg-gradient-to-br from-[#E9F3F1] via-[#F2F6F7] to-[#E5ECEC] px-6 py-16 text-center shadow-[0_24px_64px_rgba(11,12,15,0.06)] sm:px-12 sm:py-20">
            <h2 className="font-display mx-auto max-w-2xl text-5xl leading-[0.98] tracking-[-0.03em] text-fg sm:text-7xl">
              Your voice, <span className="text-teal-text">typed.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base text-muted sm:text-lg">
              Speak naturally in 100+ languages across every desktop app—free forever.
            </p>
            <div className="mt-8 flex justify-center">
              <DownloadButton showAlternate />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};
