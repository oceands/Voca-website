import catalogJson from './catalog.json';
import { normalizeLanguageCode, type LanguageCode } from './languages';

export type EngineFamily = 'audio-llm' | 'whisper-ggml' | 'onnx-tdt' | 'onnx-ctc';
export type ComputeTier = 'gpu' | 'cpu';
export type ScoreTier = 'studio' | 'strong' | 'usable' | 'limited';

export type DynamicBadge =
  | 'Recommended'
  | 'Fastest'
  | 'Best Accuracy'
  | 'Best for Arabic'
  | 'Live Preview'
  | 'CPU Friendly';

export interface CatalogModel {
  id: string;
  name: string;
  description: string;
  repo: string;
  engine: EngineFamily;
  license: string;
  runtimeReady: boolean;
  speed: 1 | 2 | 3 | 4;
  sizeLabel: string;
  sizeMb: number;
  supportedLanguages: LanguageCode[];
  scores: Partial<Record<LanguageCode, number>>;
  benchmarks: {
    accuracy: number;
    speed: number;
    multilingual: number;
    efficiency: number;
  };
  capabilities: {
    streaming: boolean;
    translate: boolean;
    languageDetection: boolean;
  };
  defaultParams: {
    computeDevice?: 'auto' | 'gpu' | 'cpu';
    quantization?: string;
    beamSize?: number;
    temperature?: number;
    chunkLatencyMs?: number;
    cpuThreads?: number;
    decodingStrategy?: string;
    itn?: boolean;
    smartPunctuation?: boolean;
  };
  files: Array<{
    name: string;
    url: string;
    sha256: string;
  }>;
}

export interface VadSpec {
  id: string;
  fileName: string;
  sha256: string;
  license: string;
  url: string;
}

interface RawCatalog {
  schemaVersion: number;
  vad: VadSpec;
  models: Array<
    Omit<CatalogModel, 'supportedLanguages' | 'scores' | 'speed'> & {
      speed: number;
      supportedLanguages: string[];
      scores: Record<string, number>;
    }
  >;
}

const rawCatalog = catalogJson as unknown as RawCatalog;

export const VAD_SPEC: VadSpec = rawCatalog.vad;

export const MODELS_CATALOG: CatalogModel[] = rawCatalog.models.map((model) => {
  const scores: Partial<Record<LanguageCode, number>> = {};
  for (const [rawCode, val] of Object.entries(model.scores)) {
    const code = normalizeLanguageCode(rawCode);
    if (code && typeof val === 'number') {
      scores[code] = val;
    }
  }
  const supportedLanguages = model.supportedLanguages
    .map((raw) => normalizeLanguageCode(raw))
    .filter((c): c is LanguageCode => c !== null);

  return {
    ...model,
    speed: Math.min(4, Math.max(1, model.speed)) as 1 | 2 | 3 | 4,
    supportedLanguages,
    scores,
  };
});

export function getEngineLabel(engine: EngineFamily): string {
  switch (engine) {
    case 'audio-llm':
      return 'Audio-LLM';
    case 'whisper-ggml':
      return 'Whisper GGUF';
    case 'onnx-tdt':
      return 'TDT / Streaming';
    case 'onnx-ctc':
      return 'CTC / Encoder';
  }
}

export function getScoreTier(score: number): ScoreTier {
  if (score >= 90) return 'studio';
  if (score >= 78) return 'strong';
  if (score >= 62) return 'usable';
  return 'limited';
}

export function getCompositeScore(model: CatalogModel, langs: LanguageCode[]): number | null {
  const values = langs
    .map((code) => model.scores[code])
    .filter((v): v is number => typeof v === 'number');
  if (values.length === 0) return null;
  const avg = values.reduce((sum, val) => sum + val, 0) / values.length;
  return Math.round(avg);
}

function modelMatchesAllLangs(model: CatalogModel, langs: LanguageCode[]): boolean {
  if (langs.length === 0) return true;
  return langs.every((l) => model.supportedLanguages.includes(l));
}

function avgLangScore(model: CatalogModel, langs: LanguageCode[]): number {
  if (langs.length === 0) return model.benchmarks.accuracy;
  const vals = langs
    .map((l) => model.scores[l])
    .filter((v): v is number => typeof v === 'number');
  if (vals.length === 0) return model.benchmarks.accuracy;
  return vals.reduce((sum, v) => sum + v, 0) / vals.length;
}

export function computeDynamicBadges(
  models: CatalogModel[],
  selectedLanguages: LanguageCode[],
  computeTier: ComputeTier
): Record<string, DynamicBadge[]> {
  const badges: Record<string, DynamicBadge[]> = {};
  for (const m of models) {
    badges[m.id] = [];
  }
  if (models.length === 0) return badges;

  const fullMatches = models.filter((m) => modelMatchesAllLangs(m, selectedLanguages));
  const pool = fullMatches.length > 0 ? fullMatches : models;

  const pushBadge = (id: string, badge: DynamicBadge) => {
    const list = badges[id];
    if (!list || list.includes(badge) || list.length >= 2) return;
    list.push(badge);
  };

  const tierEligible =
    computeTier === 'cpu' ? pool.filter((m) => m.sizeMb <= 900) : pool;
  const recPool = tierEligible.length > 0 ? tierEligible : pool;

  const recommended = [...recPool].sort((a, b) => {
    const accA = avgLangScore(a, selectedLanguages);
    const accB = avgLangScore(b, selectedLanguages);
    const scoreA =
      computeTier === 'gpu'
        ? accA * 0.65 + a.benchmarks.multilingual * 0.15 + a.benchmarks.speed * 0.2
        : accA * 0.4 + a.benchmarks.speed * 0.3 + a.benchmarks.efficiency * 0.3;
    const scoreB =
      computeTier === 'gpu'
        ? accB * 0.65 + b.benchmarks.multilingual * 0.15 + b.benchmarks.speed * 0.2
        : accB * 0.4 + b.benchmarks.speed * 0.3 + b.benchmarks.efficiency * 0.3;
    return scoreB - scoreA || a.sizeMb - b.sizeMb;
  })[0];

  if (recommended) {
    pushBadge(recommended.id, 'Recommended');
  }

  if (selectedLanguages.includes('ar')) {
    const arabicSpecial = pool.find((m) => m.id === 'cohere-transcribe-arabic-07-2026');
    if (arabicSpecial) {
      pushBadge(arabicSpecial.id, 'Best for Arabic');
    }
  }

  const fastest = [...pool].sort(
    (a, b) =>
      b.benchmarks.speed - a.benchmarks.speed ||
      b.speed - a.speed ||
      a.sizeMb - b.sizeMb
  )[0];
  if (fastest) {
    pushBadge(fastest.id, 'Fastest');
  }

  const mostAccurate = [...pool].sort(
    (a, b) =>
      avgLangScore(b, selectedLanguages) - avgLangScore(a, selectedLanguages) ||
      b.benchmarks.accuracy - a.benchmarks.accuracy
  )[0];
  if (mostAccurate) {
    pushBadge(mostAccurate.id, 'Best Accuracy');
  }

  for (const m of models) {
    if (m.capabilities.streaming) {
      pushBadge(m.id, 'Live Preview');
    }
    if (computeTier === 'cpu' && m.sizeMb <= 485 && m.benchmarks.efficiency >= 85) {
      pushBadge(m.id, 'CPU Friendly');
    }
  }

  return badges;
}

export interface CuratedPick {
  role: string;
  hint: string;
  model: CatalogModel;
  badges: DynamicBadge[];
  compositeScore: number;
  coversAllSelected: boolean;
}

export function pickCuratedStarterModels(
  catalog: CatalogModel[],
  selectedLanguages: LanguageCode[],
  computeTier: ComputeTier
): CuratedPick[] {
  if (catalog.length === 0) return [];

  const badges = computeDynamicBadges(catalog, selectedLanguages, computeTier);
  const covering = catalog.filter((m) => modelMatchesAllLangs(m, selectedLanguages));
  const pool = covering.length >= 2 ? covering : catalog;

  const findByBadge = (target: DynamicBadge): CatalogModel | undefined =>
    pool.find((m) => badges[m.id]?.includes(target)) ??
    catalog.find((m) => badges[m.id]?.includes(target));

  const recommended =
    findByBadge('Best for Arabic') ??
    findByBadge('Recommended') ??
    pool[0];

  const faster =
    pool
      .filter((m) => m.id !== recommended.id && badges[m.id]?.includes('Fastest'))
      .at(0) ??
    [...pool]
      .filter((m) => m.id !== recommended.id)
      .sort((a, b) => b.speed - a.speed || a.sizeMb - b.sizeMb)[0] ??
    recommended;

  const accurate =
    pool
      .filter(
        (m) =>
          m.id !== recommended.id &&
          m.id !== faster.id &&
          badges[m.id]?.includes('Best Accuracy')
      )
      .at(0) ??
    [...pool]
      .filter((m) => m.id !== recommended.id && m.id !== faster.id)
      .sort(
        (a, b) =>
          avgLangScore(b, selectedLanguages) - avgLangScore(a, selectedLanguages)
      )[0] ??
    recommended;

  const makePick = (role: string, hint: string, model: CatalogModel): CuratedPick => ({
    role,
    hint,
    model,
    badges: badges[model.id] ?? [],
    compositeScore: getCompositeScore(model, selectedLanguages) ?? model.benchmarks.accuracy,
    coversAllSelected: modelMatchesAllLangs(model, selectedLanguages),
  });

  const out: CuratedPick[] = [
    makePick(
      selectedLanguages.includes('ar') && recommended.id.includes('arabic')
        ? 'Best for Arabic'
        : 'Recommended',
      computeTier === 'gpu'
        ? 'Optimal balance of Resonance accuracy and GPU speed'
        : 'Light footprint tuned for fast CPU-only transcription',
      recommended
    ),
  ];

  if (faster.id !== recommended.id) {
    out.push(
      makePick(
        'Fastest',
        faster.capabilities.streaming
          ? 'Streams live partial words straight into the dictation pill'
          : 'Compact download with near-instantaneous response',
        faster
      )
    );
  }

  if (accurate.id !== recommended.id && accurate.id !== faster.id) {
    out.push(
      makePick(
        'Highest Accuracy',
        'Top Resonance score across your selected languages',
        accurate
      )
    );
  }

  return out;
}
