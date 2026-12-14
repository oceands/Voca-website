import React from 'react';

export const Container: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => <div className={`mx-auto w-full max-w-[1120px] px-6 ${className}`}>{children}</div>;

/**
 * Real app screenshot in a quiet frame.
 * `crop` hides the app sidebar + title bar so the content reads larger
 * (screens are 2000×1281; sidebar ends at x=380, title bar at y=59).
 */
export const Screen: React.FC<{ src: string; alt: string; crop?: boolean; className?: string }> = ({
  src,
  alt,
  crop = false,
  className = '',
}) => (
  <div
    className={`relative overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_24px_64px_rgba(36,45,61,0.12)] ${
      crop ? 'aspect-[16/10]' : ''
    } ${className}`}
  >
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={crop ? 'absolute max-w-none' : 'block h-auto w-full'}
      style={crop ? { width: '123.5%', left: '-23.5%', top: '-5.8%' } : undefined}
    />
  </div>
);

export const Kbd: React.FC<{ children: React.ReactNode; large?: boolean }> = ({ children, large }) => (
  <kbd
    className={`inline-flex items-center justify-center rounded-lg border border-line-strong bg-raised font-mono text-fg shadow-[inset_0_-2px_0_rgba(36,45,61,0.1)] ${
      large ? 'h-14 min-w-14 px-4 text-base' : 'h-6 min-w-6 px-1.5 text-xs'
    }`}
  >
    {children}
  </kbd>
);
