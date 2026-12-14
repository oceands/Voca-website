import React from 'react';
import { Download } from 'lucide-react';
import { useDetectedOS } from '../hooks/useDetectedOS';
import { Link } from '../router';

interface DownloadButtonProps {
  size?: 'sm' | 'lg';
  variant?: 'default' | 'nav-pill';
  /** Show the quiet "Also available for …" link under the button. */
  showAlternate?: boolean;
  align?: 'start' | 'center';
}

const WindowsGlyph: React.FC<{ size?: number }> = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M3 5.5L10.5 4.4V11.5H3V5.5ZM11.5 4.2L21 2.8V11.5H11.5V4.2ZM3 12.5H10.5V19.6L3 18.5V12.5ZM11.5 12.5H21V21.2L11.5 19.8V12.5Z" />
  </svg>
);

const AppleGlyph: React.FC<{ size?: number }> = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
  </svg>
);

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 whitespace-nowrap';
const primary =
  'bg-fg text-surface hover:bg-[#1C1F28] shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_24px_rgba(11,12,15,0.16)] active:scale-[0.98]';
const secondary =
  'border border-line-strong bg-surface text-fg hover:bg-raised';
const sizes = {
  sm: 'h-9 px-4 text-[13px]',
  lg: 'h-12 px-6 text-[15px]',
};

export const DownloadButton: React.FC<DownloadButtonProps> = ({
  size = 'lg',
  variant = 'default',
  showAlternate = false,
  align = 'center',
}) => {
  const os = useDetectedOS();
  const alignCls = align === 'center' ? 'items-center' : 'items-start';

  const OsIcon =
    os === 'windows' ? WindowsGlyph : os === 'macos' ? AppleGlyph : null;

  if (os === 'other') {
    if (size === 'sm') {
      return (
        <Link to="/download" className={`${base} ${primary} ${sizes.sm}`}>
          <Download size={13} strokeWidth={2.25} aria-hidden="true" />
          Download
        </Link>
      );
    }
    return (
      <div className={`flex flex-col gap-3 ${alignCls}`}>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/download" className={`${base} ${primary} ${sizes.lg}`}>
            <WindowsGlyph size={15} />
            Windows
          </Link>
          <Link to="/download" className={`${base} ${secondary} ${sizes.lg}`}>
            <AppleGlyph size={15} />
            macOS
          </Link>
        </div>
        {showAlternate && (
          <p className="text-sm text-subtle">Windows 10/11 · macOS 13+ (Apple Silicon &amp; Intel)</p>
        )}
      </div>
    );
  }

  const platformLabel = os === 'windows' ? 'Windows' : 'macOS';
  const alternateLabel = os === 'windows' ? 'Also available for macOS' : 'Also available for Windows';

  if (size === 'sm') {
    return (
      <Link to="/download" className={`${base} ${primary} ${sizes.sm}`}>
        {OsIcon ? <OsIcon size={13} /> : <Download size={13} strokeWidth={2.25} aria-hidden="true" />}
        {variant === 'nav-pill' ? `Download for ${platformLabel}` : 'Download'}
      </Link>
    );
  }

  return (
    <div className={`flex flex-col gap-3 ${alignCls}`}>
      <Link to="/download" className={`${base} ${primary} ${sizes.lg}`}>
        {OsIcon ? <OsIcon size={15} /> : <Download size={16} strokeWidth={2.25} aria-hidden="true" />}
        Download for {platformLabel}
      </Link>
      {showAlternate && (
        <Link
          to="/download"
          className="text-sm text-subtle transition-colors hover:text-fg"
        >
          {alternateLabel}
        </Link>
      )}
    </div>
  );
};
