import React from 'react';
import { Download } from 'lucide-react';
import { useDetectedOS } from '../hooks/useDetectedOS';
import { Link } from '../router';

interface DownloadButtonProps {
  size?: 'sm' | 'lg';
  /** Show the quiet "Also available for …" link under the button. */
  showAlternate?: boolean;
  align?: 'start' | 'center';
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors';
const primary = 'bg-teal text-bg hover:bg-teal-hover';
const secondary = 'border border-line-strong text-fg hover:bg-surface';
const sizes = {
  sm: 'h-9 px-4 text-sm',
  lg: 'h-12 px-6 text-[15px]',
};

export const DownloadButton: React.FC<DownloadButtonProps> = ({
  size = 'lg',
  showAlternate = false,
  align = 'center',
}) => {
  const os = useDetectedOS();
  const alignCls = align === 'center' ? 'items-center' : 'items-start';

  // Unknown / mobile: a clean two-option selector.
  if (os === 'other') {
    if (size === 'sm') {
      return (
        <Link to="/download" className={`${base} ${primary} ${sizes.sm}`}>
          Download
        </Link>
      );
    }
    return (
      <div className={`flex flex-col gap-3 ${alignCls}`}>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/download" className={`${base} ${primary} ${sizes.lg}`}>
            <Download size={16} strokeWidth={2.25} aria-hidden="true" />
            Windows
          </Link>
          <Link to="/download" className={`${base} ${secondary} ${sizes.lg}`}>
            <Download size={16} strokeWidth={2.25} aria-hidden="true" />
            macOS
          </Link>
        </div>
        {showAlternate && (
          <p className="text-sm text-subtle">Windows 10/11 · macOS 13+ (Apple Silicon)</p>
        )}
      </div>
    );
  }

  const platformLabel = os === 'windows' ? 'Windows' : 'macOS';
  const alternateLabel = os === 'windows' ? 'Also available for macOS' : 'Also available for Windows';

  if (size === 'sm') {
    return (
      <Link to="/download" className={`${base} ${primary} ${sizes.sm}`}>
        Download
      </Link>
    );
  }

  return (
    <div className={`flex flex-col gap-3 ${alignCls}`}>
      <Link to="/download" className={`${base} ${primary} ${sizes.lg}`}>
        <Download size={16} strokeWidth={2.25} aria-hidden="true" />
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
