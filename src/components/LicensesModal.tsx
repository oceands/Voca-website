import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import licensesText from '../data/THIRD_PARTY_LICENSES.txt?raw';

interface LicensesModalProps {
  open: boolean;
  onClose: () => void;
}

export const LicensesModal: React.FC<LicensesModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Third-Party Software and Model Notices"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl overflow-hidden rounded-2xl border border-[rgba(248,249,250,0.16)] bg-[#13151B] shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[rgba(248,249,250,0.09)] px-5 py-4">
          <div>
            <h3 className="text-sm font-semibold text-[#F8F9FA]">
              Third-Party Software &amp; Model Notices
            </h3>
            <p className="text-xs text-[#878E9E]">
              Open-source libraries, Rust crates, and upstream speech model licenses bundled or
              supported by Voca.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close licenses dialog"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[rgba(248,249,250,0.12)] bg-[#1C1F28] text-[#A4AAB8] hover:text-[#F8F9FA]"
          >
            <X size={16} />
          </button>
        </div>

        <pre className="font-mono-code max-h-[70vh] overflow-y-auto whitespace-pre-wrap bg-[#0B0C0F] p-5 text-xs leading-relaxed text-[#A4AAB8]">
          {licensesText}
        </pre>
      </div>
    </div>
  );
};
