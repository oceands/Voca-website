import React from 'react';
import { ArrowDown, ArrowRight, Globe2, LockKeyhole, Sparkles } from 'lucide-react';
import { DownloadButton } from '../components/DownloadButton';
import { HeroVoiceScene } from '../components/HeroVoiceScene';
import { Pill } from '../components/Pill';
import { Container, Screen } from '../components/ui';
import { Link, useDocumentTitle } from '../router';

const PILLARS = [
  { title: 'Free to use', line: 'No subscription or word cap.' },
  { title: 'Runs locally', line: 'Your microphone audio stays on your device.' },
  { title: 'Open source', line: 'Built in the open on GitHub.' },
  { title: '100+ languages', line: 'Choose a model that fits your voice.' },
];

export const HomePage: React.FC = () => {
  useDocumentTitle('Voca — Private voice typing for Windows and Mac', 'Voca turns speech into clean text in any desktop app. Free, open-source voice typing with 24 local models, 100+ languages, and no subscription.');
  return <>
    <section className="home-hero relative overflow-hidden pt-16 pb-24 sm:pt-24 sm:pb-32">
      <Container className="home-hero-grid grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-8">
        <div className="hero-copy relative z-10">
          <p className="hero-kicker inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1.5 text-xs text-muted"><span className="hero-kicker-dot" /> Private voice typing for your desktop</p>
          <h1 className="font-display mt-7 max-w-[620px] text-[58px] leading-[0.94] tracking-[-0.04em] sm:text-[76px] xl:text-[88px]">Say it once.<br /><em className="text-teal-text">Use it anywhere.</em></h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">Talk naturally. Voca turns your words into text in the app you are already using. Free, local, and yours to control.</p>
          <div className="mt-8 flex flex-wrap items-center gap-5"><DownloadButton /><Link to="/docs/getting-started" className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg">See how it works <ArrowRight className="transition-transform group-hover:translate-x-1" size={15} /></Link></div>
          <p className="mt-4 text-xs text-subtle">Free · Windows and macOS · Runs locally</p>
        </div>
        <HeroVoiceScene />
      </Container>
    </section>

    <section className="border-y border-line"><Container className="grid grid-cols-2 md:grid-cols-4">{PILLARS.map((p, i) => <div key={p.title} className={`pillar-item py-8 md:py-10 ${i % 2 ? 'pl-5' : 'pr-5'} md:px-0 ${i ? 'md:border-l md:border-line md:pl-7' : ''} ${i < 2 ? 'border-b border-line md:border-b-0' : ''}`}><div className="text-base font-semibold">{p.title}</div><div className="mt-1 text-sm text-subtle">{p.line}</div></div>)}</Container></section>

    <section className="paywall-moment border-b border-line py-28 sm:py-40"><Container className="relative"><p className="font-mono text-xs uppercase tracking-[.18em] text-teal-text">A better way to dictate</p><h2 className="paywall-line mt-6 max-w-5xl font-display text-5xl leading-[.98] tracking-[-.035em] sm:text-7xl lg:text-[92px]">Transcription should not sit <span>behind a paywall.</span></h2><div className="mt-9 flex flex-wrap items-center justify-between gap-6"><p className="max-w-md leading-relaxed text-muted">No subscription timer. No word counter. Install Voca and start speaking.</p><Link to="/download" className="inline-flex items-center gap-2 text-sm font-semibold text-fg hover:text-teal-text">Get Voca <ArrowDown size={15} /></Link></div><div className="paywall-stamp" aria-hidden="true"><span>0</span><span>monthly</span><span>bill</span></div></Container></section>

    <section className="py-24 sm:py-32"><Container className="flex flex-col gap-28 sm:gap-36">
      <div className="grid items-center gap-10 md:grid-cols-12 md:gap-16"><div className="md:col-span-4"><p className="mb-4 font-mono text-xs uppercase tracking-[.16em] text-teal-text">Right where you left your cursor</p><h2 className="font-display text-4xl leading-[1.03] tracking-[-.025em] sm:text-5xl">Your words land in the app you chose.</h2><p className="mt-4 text-[17px] leading-relaxed text-muted">Email, chat, notes, documents. Press your shortcut and Voca types into the active app.</p></div><div className="md:col-span-8"><div className="destination-stage"><div className="destination-window destination-back"><span className="destination-app-dot" /><span className="destination-line wide" /><span className="destination-line" /><span className="destination-line short" /><span className="destination-name">NOTES</span></div><div className="destination-window destination-front"><span className="destination-window-head"><span className="destination-app-dot" /> Reply to team <span className="destination-window-actions">•••</span></span><span className="destination-message">Sounds good. I’ll send the update before lunch.</span><div className="destination-composer"><span>Write a reply…</span><span className="destination-cursor" /><Pill state="listening" /></div><span className="destination-name">EMAIL</span></div><div className="destination-mobile"><span className="destination-app-dot" /><span className="destination-line wide" /><span className="destination-line short" /><Pill state="transcribing" /></div><div className="destination-signal" aria-hidden="true" /></div></div></div>

      <div className="grid items-center gap-10 md:grid-cols-12 md:gap-16"><div className="order-2 md:order-1 md:col-span-8"><Screen crop src="/brand/screens/dictionary-light.png" alt="Voca Dictionary settings for custom words and corrections" /></div><div className="order-1 md:order-2 md:col-span-4"><p className="mb-4 font-mono text-xs uppercase tracking-[.16em] text-teal-text">Sounds like you</p><h2 className="font-display text-4xl leading-[1.03] tracking-[-.025em] sm:text-5xl">Keep the words that matter.</h2><p className="mt-4 text-[17px] leading-relaxed text-muted">Names, specialist terms and your preferred spelling. Add them once in Dictionary and keep moving.</p><Link to="/docs/dictionary" className="group mt-6 inline-flex items-center gap-2 text-sm text-fg">Explore Dictionary <ArrowRight className="transition-transform group-hover:translate-x-1" size={15} /></Link></div></div>

      <div className="grid items-center gap-10 md:grid-cols-12 md:gap-16"><div className="md:col-span-4"><p className="mb-4 font-mono text-xs uppercase tracking-[.16em] text-teal-text">A voice for every language</p><h2 className="font-display text-4xl leading-[1.03] tracking-[-.025em] sm:text-5xl">More than 100 languages. Your choice of model.</h2><p className="mt-4 text-[17px] leading-relaxed text-muted">Compare 24 speech models by language, speed and size. Choose one that works for you.</p><Link to="/download" className="group mt-6 inline-flex items-center gap-2 text-sm text-fg">Find your model <ArrowRight className="transition-transform group-hover:translate-x-1" size={15} /></Link></div><div className="md:col-span-8"><div className="language-scene"><div className="language-globe"><Globe2 size={30} /></div><div className="language-orbit language-orbit-a">{['English', 'العربية', 'Español', '日本語', 'اردو'].map(x => <span key={x}>{x}</span>)}</div><div className="language-orbit language-orbit-b">{['Français', 'हिन्दी', '中文', 'Português', 'Deutsch'].map(x => <span key={x}>{x}</span>)}</div><div className="language-count"><strong>100<span>+</span></strong><small>languages</small></div></div></div></div>
    </Container></section>

    <section className="privacy-moment border-y border-line py-24 sm:py-32"><Container className="grid gap-12 md:grid-cols-12 md:items-end"><div className="md:col-span-8"><p className="mb-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[.16em] text-teal-text"><LockKeyhole size={14} /> Private by default</p><h2 className="font-display max-w-4xl text-5xl leading-[.98] tracking-[-.03em] sm:text-7xl">Your voice belongs <em className="text-teal-text">to you.</em></h2></div><div className="md:col-span-4"><p className="leading-relaxed text-muted">Audio stays on your computer while Voca transcribes it. AI polishing is optional and uses the provider you choose.</p><Link to="/privacy" className="group mt-5 inline-flex items-center gap-2 text-sm text-fg">Read our privacy policy <ArrowRight className="transition-transform group-hover:translate-x-1" size={15} /></Link></div></Container></section>

    <section className="last-word py-24 sm:py-32"><Container className="grid items-end gap-10 md:grid-cols-12"><div className="md:col-span-8"><p className="mb-5 font-mono text-xs uppercase tracking-[.16em] text-teal-text"><Sparkles className="mr-2 inline" size={14} /> Less typing. More doing.</p><h2 className="font-display max-w-4xl text-5xl leading-[.98] tracking-[-.03em] sm:text-7xl">Let your hands <em className="text-teal-text">catch up.</em></h2></div><div className="md:col-span-4 md:justify-self-end"><DownloadButton showAlternate /></div></Container></section>
  </>;
};
