import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';

type Token = [raw: string, clean: string | null]; // null = filler, gets removed

const words = (...list: (string | [string, string | null])[]): Token[] =>
  list.map((w) => (typeof w === 'string' ? [w, w] : w));

const EXAMPLES = [
  { id: 'chat', label: 'Chat', tokens: words(['so', null], ['um', null], ['the', 'The'], 'new', ['voca', 'Voca'], 'build', ['uh', null], 'ships', 'on', ['friday', 'Friday.']) },
  { id: 'email', label: 'Email', tokens: words(['hi', 'Hi'], ['all', 'all,'], ['uh', null], 'the', 'release', 'notes', 'are', ['um', null], 'ready', 'for', ['review', 'review.']) },
  { id: 'code', label: 'Code', tokens: words(['um', null], ['cache', '// Cache'], 'the', 'model', 'list', ['uh', null], 'on', 'startup') },
  { id: 'notes', label: 'Notes', tokens: words(['so', null], ['record', 'Record'], 'a', ['uh', null], 'short', 'launch', ['video', 'video.']) },
];

type Phase = 'listening' | 'striking' | 'typed';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Transcript({ tokens }: { tokens: Token[] }) {
  const [still] = useState(prefersReducedMotion);
  const [shown, setShown] = useState(still ? tokens.length : 0);
  const [phase, setPhase] = useState<Phase>(still ? 'typed' : 'listening');

  useEffect(() => {
    if (still) return;
    const end = tokens.length * 200;
    const timers = tokens.map((_, i) => window.setTimeout(() => setShown(i + 1), i * 200));
    timers.push(window.setTimeout(() => setPhase('striking'), end + 300));
    timers.push(window.setTimeout(() => setPhase('typed'), end + 900));
    return () => timers.forEach(window.clearTimeout);
  }, [tokens, still]);

  return (
    <div className={`vd-body vd-${phase}`}>
      <p className="vd-text" aria-hidden="true">
        {tokens.map(([raw, clean], i) => (
          <span key={i} className={`vd-word${clean === null ? ' vd-filler' : ''}${i < shown ? ' vd-in' : ''}`}>
            {phase === 'typed' && clean !== null ? clean : raw}
          </span>
        ))}
      </p>
      <p className="vd-sr">{tokens.map(([, clean]) => clean).filter(Boolean).join(' ')}</p>
      <span className="vd-status" aria-hidden="true">{phase === 'typed' ? 'Typed' : 'Listening'}</span>
    </div>
  );
}

export const HeroVoiceScene: React.FC = () => {
  const [active, setActive] = useState(0);
  const [run, setRun] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const visible = useRef(false);
  const replay = () => setRun((n) => n + 1);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { visible.current = entry.isIntersecting; });
    if (root.current) observer.observe(root.current);
    const onKey = (e: KeyboardEvent) => {
      if (!visible.current || e.repeat || !(e.ctrlKey && e.shiftKey && e.code === 'Space')) return;
      e.preventDefault();
      replay();
    };
    window.addEventListener('keydown', onKey);
    return () => { observer.disconnect(); window.removeEventListener('keydown', onKey); };
  }, []);

  const onTabKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + EXAMPLES.length) % EXAMPLES.length;
    setActive(next);
    (e.currentTarget.children[next] as HTMLElement).focus();
  };

  const example = EXAMPLES[active];

  return (
    <div className="voice-demo" ref={root}>
      <div className="vd-tabs" role="tablist" aria-label="Where Voca is typing" onKeyDown={onTabKey}>
        {EXAMPLES.map((item, i) => (
          <button key={item.id} type="button" role="tab" id={`vd-tab-${item.id}`} aria-controls="vd-panel"
            aria-selected={i === active} tabIndex={i === active ? 0 : -1}
            onClick={() => { setActive(i); replay(); }}>
            {item.label}
          </button>
        ))}
      </div>
      <div id="vd-panel" role="tabpanel" aria-labelledby={`vd-tab-${example.id}`} data-kind={example.id}>
        <Transcript key={`${example.id}-${run}`} tokens={example.tokens} />
      </div>
      <div className="vd-footer">
        <button type="button" onClick={replay}><RotateCcw size={14} aria-hidden="true" />Replay</button>
        <span className="vd-keys"><kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>Space</kbd></span>
      </div>
    </div>
  );
};