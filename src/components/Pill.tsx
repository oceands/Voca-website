import React from 'react';

/** Voca's floating Dictation Pill: state dot + 9 reactive micro-beads. */
export const Pill: React.FC<{
  state: 'idle' | 'listening' | 'transcribing';
  className?: string;
}> = ({ state, className = '' }) => {
  const color = state === 'listening' ? 'bg-rose' : 'bg-teal';
  const animate = state !== 'idle';

  return (
    <div
      className={`inline-flex h-10 items-center gap-3 rounded-full border border-line-strong bg-surface px-4 shadow-[0_12px_32px_rgba(36,45,61,0.14)] ${className}`}
      aria-label={`Dictation pill: ${state}`}
      role="img"
    >
      <span className={`h-2.5 w-2.5 rounded-full ${color} ${animate ? 'voca-dot' : ''}`} />
      <span className="flex h-5 items-center gap-[3px]" aria-hidden="true">
        {Array.from({ length: 9 }, (_, i) => (
          <span
            key={i}
            className={`block w-[3px] rounded-full ${state === 'idle' ? 'h-[3.5px] bg-subtle' : `h-5 ${color} voca-bead`}`}
            style={animate ? { animationDelay: `${(i % 5) * 0.11 + (i > 4 ? 0.05 : 0)}s` } : undefined}
          />
        ))}
      </span>
    </div>
  );
};
