import React, { useMemo, useState } from 'react';
import { LANGUAGES, SORTED_LANGUAGES, type LanguageCode } from '../data/languages';
import {
  getEngineLabel,
  MODELS_CATALOG,
  pickCuratedStarterModels,
  type ComputeTier,
} from '../data/models';

const Segmented = <T extends string>({
  value,
  options,
  onChange,
  label,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
  label: string;
}) => (
  <div role="radiogroup" aria-label={label} className="inline-flex rounded-full border border-line p-1">
    {options.map((o) => (
      <button
        key={o.value}
        type="button"
        role="radio"
        aria-checked={value === o.value}
        onClick={() => onChange(o.value)}
        className={`h-8 cursor-pointer rounded-full px-4 text-sm transition-colors ${
          value === o.value ? 'bg-raised text-fg' : 'text-muted hover:text-fg'
        }`}
      >
        {o.label}
      </button>
    ))}
  </div>
);

/** "Which model should I start with?" — mirrors Voca's onboarding picker. */
export const ModelPicker: React.FC = () => {
  const [lang, setLang] = useState<LanguageCode>('en');
  const [tier, setTier] = useState<ComputeTier>('gpu');

  const picks = useMemo(() => pickCuratedStarterModels(MODELS_CATALOG, [lang], tier), [lang, tier]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <label className="sr-only" htmlFor="picker-lang">
          Language
        </label>
        <select
          id="picker-lang"
          value={lang}
          onChange={(e) => setLang(e.target.value as LanguageCode)}
          className="h-10 cursor-pointer rounded-full border border-line bg-bg px-4 text-sm text-fg outline-none"
        >
          {SORTED_LANGUAGES.map(({ code, meta }) => (
            <option key={code} value={code}>
              {meta.name}
            </option>
          ))}
        </select>
        <Segmented
          label="Hardware"
          value={tier}
          onChange={setTier}
          options={[
            { value: 'gpu', label: 'GPU' },
            { value: 'cpu', label: 'CPU only' },
          ]}
        />
      </div>

      <ul className="mt-8 divide-y divide-line border-y border-line">
        {picks.map((p, i) => (
          <li key={p.model.id} className="flex items-center justify-between gap-6 py-5">
            <div className="min-w-0">
              <div className="flex items-baseline gap-3">
                <span className="font-semibold">{p.model.name}</span>
                {i === 0 && <span className="text-xs text-teal-text">Best start</span>}
              </div>
              <div className="mt-1 text-sm text-subtle">
                {p.role} · {getEngineLabel(p.model.engine)} · {p.model.sizeLabel}
              </div>
            </div>
            <div className="shrink-0 text-right">
              <div className="font-mono text-lg">{p.compositeScore}</div>
              <div className="text-xs text-subtle">{LANGUAGES[lang].name} score</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
