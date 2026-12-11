import React from 'react';
import { ArrowRight, AudioLines, HeartHandshake, LockKeyhole, Mic2, Sparkles } from 'lucide-react';
import { Container, Screen } from '../components/ui';
import { GITHUB_REPO_URL } from '../config/releases';
import { Link, useDocumentTitle } from '../router';

const FLOW = [
  { icon: Mic2, title: 'You speak', line: 'Start with a shortcut in the app you already use.' },
  { icon: AudioLines, title: 'Voca listens', line: 'Silence is trimmed on your computer before transcription.' },
  { icon: Sparkles, title: 'Words appear', line: 'A model on your device turns speech into text and pastes it.' },
];

export const AboutPage: React.FC = () => {
  useDocumentTitle('About Voca — Private voice typing made simple', 'Why Voca exists, how on-device voice typing works, and how to get help or get started.');
  return <>
    <section className="about-hero pt-20 pb-24 sm:pt-28 sm:pb-32"><Container>
      <p className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-teal-text">Meet Voca</p>
      <h1 className="font-display max-w-4xl text-[56px] leading-[0.98] tracking-[-0.03em] sm:text-[80px]">Your voice, without <em className="text-teal-text">the busywork</em>.</h1>
      <div className="mt-10 grid max-w-3xl gap-6 text-lg leading-relaxed text-muted sm:grid-cols-2">
        <p>Voca began with a simple frustration: speaking is quick, but turning speech into text often means paying monthly or sending a recording to someone else’s server.</p>
        <p>Voca runs speech models on your computer, works in the apps you already use, and is open source so you can check every claim on <a href={GITHUB_REPO_URL} target="_blank" rel="noreferrer" className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">GitHub</a>.</p>
      </div>
      <div className="about-wave mt-16" aria-hidden="true">{Array.from({ length: 46 }, (_, i) => <span key={i} style={{ '--bar': `${18 + Math.abs(Math.sin(i * 1.43) * 78)}%`, '--delay': `${(i % 9) * -0.13}s` } as React.CSSProperties} />)}</div>
    </Container></section>

    <section className="border-t border-line py-24 sm:py-32"><Container className="grid items-start gap-12 md:grid-cols-12 md:gap-16">
      <div className="md:col-span-4"><p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-teal-text">A calmer way to write</p><h2 className="font-display text-4xl leading-[1.05] tracking-[-0.02em] sm:text-5xl">Writing should keep up with your thoughts.</h2></div>
      <div className="grid gap-4 sm:grid-cols-2 md:col-span-8">{[['Keep your voice close', 'Your recordings and transcripts stay on your computer by default.'], ['Use it where you work', 'A shortcut puts your words into the window you are already using.'], ['Choose what suits you', 'Pick a speech model for your languages and your computer.'], ['No meter running', 'Voca is free to use, with no account or word limit.']].map(([title, body], i) => <div key={title} className="about-value rounded-2xl border border-line bg-surface p-6" style={{ animationDelay: `${i * 90}ms` }}><span className="font-mono text-xs text-teal-text">0{i + 1}</span><h3 className="mt-8 text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{body}</p></div>)}</div>
    </Container></section>

    <section className="border-t border-line py-24 sm:py-32"><Container><div className="max-w-xl"><p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-teal-text">Under the hood, simply</p><h2 className="font-display text-4xl tracking-[-0.02em] sm:text-5xl">Three small steps. All on your device.</h2></div><div className="about-flow mt-12 grid gap-4 md:grid-cols-3">{FLOW.map(({ icon: Icon, title, line }, i) => <div key={title} className="about-flow-card relative rounded-2xl border border-line bg-surface p-7"><div className="flex items-center justify-between"><span className="flex h-11 w-11 items-center justify-center rounded-full bg-raised text-teal-text"><Icon size={20}/></span><span className="font-mono text-xs text-subtle">STEP 0{i + 1}</span></div><h3 className="mt-9 text-xl font-semibold">{title}</h3><p className="mt-2 leading-relaxed text-muted">{line}</p>{i < FLOW.length - 1 && <ArrowRight className="about-flow-arrow absolute -right-3 top-1/2 z-10 hidden text-teal-text md:block" size={20}/>}</div>)}</div><p className="mt-5 text-sm text-subtle">The optional AI polish feature can send text to a service you choose. It stays off until you set it up.</p></Container></section>

    <section className="border-t border-line py-24 sm:py-32"><Container className="grid items-center gap-12 md:grid-cols-12 md:gap-16"><div className="md:col-span-5"><LockKeyhole className="text-teal-text" size={24}/><h2 className="font-display mt-6 text-4xl leading-[1.05] tracking-[-0.02em] sm:text-5xl">A hand from the people who use it.</h2><p className="mt-4 text-[17px] leading-relaxed text-muted">Something not working? A confusing setting? Your notes help make Voca easier for everyone. You can report a problem or suggest an improvement on GitHub.</p><a href={`${GITHUB_REPO_URL}/issues`} target="_blank" rel="noreferrer" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-teal px-5 text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5">Share feedback <HeartHandshake size={16}/></a></div><div className="md:col-span-7"><Screen crop src="/brand/screens/insights-dark.png" alt="Voca Insights showing dictation speed and streaks"/></div></Container></section>

    <section className="about-start border-t border-line py-24 sm:py-32"><Container className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end"><div><p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-teal-text">Your first minute</p><h2 className="font-display max-w-2xl text-5xl leading-[1.02] tracking-[-0.025em] sm:text-7xl">Install it. Say a sentence. Keep going.</h2><p className="mt-5 max-w-lg text-muted">Setup walks you through languages, a model, your microphone and a shortcut.</p></div><Link to="/download" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-teal px-6 font-semibold text-bg transition-transform hover:-translate-y-0.5">Get started <ArrowRight size={16}/></Link></Container></section>
  </>;
};
