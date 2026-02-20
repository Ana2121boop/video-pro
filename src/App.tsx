import { useState, useCallback, useRef, useEffect } from 'react';
import {
  aiPlatforms,
  socialPlatforms,
  concepts,
  hairStyles,
  makeupStyles,
  outfits,
  accessories,
  actions,
  locations,
  cameraMovements,
  lightingOptions,
  moods,
  boosters,
  templates,
  defaultScene,
  generatePrompt,
  generateVariations,
  randomScene,
  randomBoosters,
  negativePrompts,
  platformGuides,
  directorShotTypes,
  directorLenses,
  directorCompositions,
  directorColorGrades,
  directorPacings,
  directorTransitions,
  directorPresets,
  type SceneConfig,
  type OptionItem,
  type BoosterItem,
} from './data';

/* ── helpers ─────────────────────────────────────────── */
function cn(...c: (string | false | undefined | null)[]) {
  return c.filter(Boolean).join(' ');
}

/* ── Section Title ───────────────────────────────────── */
function SectionTitle({ children, sub, badge }: { children: React.ReactNode; sub?: string; badge?: string }) {
  return (
    <div className="mb-3">
      <h3 className="text-sm font-bold uppercase tracking-widest text-purple-300 flex items-center gap-2">
        {children}
        {badge && (
          <span className="rounded-full bg-purple-600/30 border border-purple-500/40 px-2 py-0.5 text-[10px] font-bold text-purple-300 normal-case tracking-normal">
            {badge}
          </span>
        )}
      </h3>
      {sub && <p className="mt-0.5 text-xs text-gray-500">{sub}</p>}
    </div>
  );
}

/* ── Card Select (single) ────────────────────────────── */
function CardSelect({
  options,
  value,
  onChange,
  columns = 3,
  showDesc,
}: {
  options: OptionItem[];
  value: string;
  onChange: (id: string) => void;
  columns?: number;
  showDesc?: boolean;
}) {
  const colClass =
    columns === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : columns === 4
        ? 'grid-cols-2 sm:grid-cols-4'
        : 'grid-cols-2 sm:grid-cols-3';

  return (
    <div className={cn('grid gap-2', colClass)}>
      {options.map((opt) => (
        <button
          type="button"
          key={opt.id}
          onClick={(e) => {
            e.stopPropagation();
            onChange(opt.id);
          }}
          className={cn(
            'relative rounded-lg border px-3 py-2.5 text-left text-sm transition-all duration-150 cursor-pointer select-none',
            'hover:border-purple-500/60 hover:bg-purple-500/10 active:scale-[0.97]',
            value === opt.id
              ? 'border-purple-500 bg-purple-500/20 text-purple-100 shadow-md shadow-purple-500/10 ring-1 ring-purple-500/30'
              : 'border-gray-700/60 bg-gray-800/40 text-gray-300',
          )}
        >
          <span className="flex items-center gap-2">
            {opt.icon && <span className="text-base">{opt.icon}</span>}
            <span className="font-medium">{opt.label}</span>
          </span>
          {showDesc && opt.desc && (
            <p className="mt-1 text-[10px] text-gray-500 leading-tight">{opt.desc}</p>
          )}
          {opt.trending && (
            <span className="absolute -top-1.5 right-2 rounded-full bg-pink-600/90 px-1.5 py-0 text-[10px] font-bold text-white">
              HOT
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

/* ── Chip Select (multi) ─────────────────────────────── */
function ChipSelect({
  options,
  selected,
  onChange,
}: {
  options: OptionItem[];
  selected: string[];
  onChange: (ids: string[]) => void;
}) {
  const toggle = (id: string) => {
    onChange(selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id]);
  };
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          type="button"
          key={opt.id}
          onClick={(e) => {
            e.stopPropagation();
            toggle(opt.id);
          }}
          className={cn(
            'relative rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-150 cursor-pointer select-none',
            'hover:border-purple-500/60 hover:bg-purple-500/10 active:scale-[0.95]',
            selected.includes(opt.id)
              ? 'border-purple-500 bg-purple-500/25 text-purple-200'
              : 'border-gray-700/60 bg-gray-800/40 text-gray-400',
          )}
        >
          {opt.icon && <span className="mr-1">{opt.icon}</span>}
          {opt.label}
          {opt.trending && <span className="ml-1 text-pink-400">🔥</span>}
        </button>
      ))}
    </div>
  );
}

/* ── Booster Section ─────────────────────────────────── */
function BoosterSection({
  category,
  label,
  icon,
  items,
  selected,
  onChange,
}: {
  category: string;
  label: string;
  icon: string;
  items: BoosterItem[];
  selected: string[];
  onChange: (ids: string[]) => void;
}) {
  const filtered = items.filter((b) => b.category === category);
  if (filtered.length === 0) return null;
  return (
    <div>
      <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-400">
        <span>{icon}</span> {label}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {filtered.map((b) => (
          <button
            type="button"
            key={b.id}
            onClick={(e) => {
              e.stopPropagation();
              onChange(
                selected.includes(b.id)
                  ? selected.filter((s) => s !== b.id)
                  : [...selected, b.id],
              );
            }}
            className={cn(
              'rounded-md border px-2.5 py-1 text-xs font-medium transition-all duration-150 cursor-pointer select-none active:scale-[0.95]',
              selected.includes(b.id)
                ? 'border-purple-500 bg-purple-500/25 text-purple-200 shadow-sm shadow-purple-500/20'
                : 'border-gray-700/50 bg-gray-800/30 text-gray-400 hover:border-purple-600/40 hover:text-gray-300',
            )}
          >
            {b.label}
            {b.trending && <span className="ml-1">⚡</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ── Accordion ───────────────────────────────────────── */
function AccordionSection({
  id,
  title,
  icon,
  children,
  filled,
  badge,
  defaultOpen = false,
  openSections,
  toggleSection,
}: {
  id: string;
  title: string;
  icon: string;
  children: React.ReactNode;
  filled?: boolean;
  badge?: string;
  defaultOpen?: boolean;
  openSections: Record<string, boolean>;
  toggleSection: (id: string) => void;
}) {
  const isOpen = openSections[id] ?? defaultOpen;
  return (
    <div className="rounded-xl border border-gray-800/60 bg-gray-900/50 overflow-hidden">
      <button
        type="button"
        onClick={() => toggleSection(id)}
        className="flex w-full items-center justify-between px-4 py-3 text-left hover:bg-gray-800/30 transition-colors cursor-pointer"
      >
        <span className="flex items-center gap-2">
          <span className="text-lg">{icon}</span>
          <span className="text-sm font-semibold text-gray-200">{title}</span>
          {filled && <span className="h-2 w-2 rounded-full bg-purple-500 animate-pulse" />}
          {badge && (
            <span className="rounded-full bg-amber-600/30 border border-amber-500/40 px-1.5 py-0 text-[9px] font-bold text-amber-300">
              {badge}
            </span>
          )}
        </span>
        <svg
          className={cn('h-4 w-4 text-gray-500 transition-transform duration-200', isOpen && 'rotate-180')}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && (
        <div className="px-4 pb-4" onClick={(e) => e.stopPropagation()}>
          {children}
        </div>
      )}
    </div>
  );
}

/* ── Scene Editor ────────────────────────────────────── */
function SceneEditor({
  scene,
  sceneIndex,
  onFieldChange,
  multiLabel,
  directorMode,
}: {
  scene: SceneConfig;
  sceneIndex: number;
  onFieldChange: (idx: number, key: keyof SceneConfig, value: SceneConfig[keyof SceneConfig]) => void;
  multiLabel: boolean;
  directorMode: boolean;
}) {
  // Field updater — calls parent with index + key + value
  const set = useCallback(
    <K extends keyof SceneConfig>(key: K, value: SceneConfig[K]) => {
      onFieldChange(sceneIndex, key, value);
    },
    [onFieldChange, sceneIndex],
  );

  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    concept: true,
    character: true,
    action: true,
    setting: true,
    camera: true,
    director_cinematography: true,
    director_grading: true,
  });

  const toggleSection = useCallback(
    (key: string) => setOpenSections((prev) => ({ ...prev, [key]: !prev[key] })),
    [],
  );

  return (
    <div className="space-y-3">
      {multiLabel && (
        <div className="flex items-center gap-2 mb-1">
          <div className="h-px flex-1 bg-gradient-to-r from-purple-500/40 to-transparent" />
          <span className="text-xs font-bold uppercase tracking-widest text-purple-400">
            Scene {sceneIndex + 1}
          </span>
          <div className="h-px flex-1 bg-gradient-to-l from-purple-500/40 to-transparent" />
        </div>
      )}

      {/* ── Concept ── */}
      <AccordionSection id="concept" title="Video Concept" icon="🎬" filled={!!scene.concept} openSections={openSections} toggleSection={toggleSection} defaultOpen>
        <SectionTitle sub="What type of content is this?">Concept</SectionTitle>
        <CardSelect options={concepts} value={scene.concept} onChange={(v) => set('concept', v)} />
      </AccordionSection>

      {/* ── Character ── */}
      <AccordionSection id="character" title="Character Look" icon="👩‍🎤" filled={!!(scene.hair || scene.makeup || scene.outfit)} openSections={openSections} toggleSection={toggleSection} defaultOpen>
        <div className="space-y-5">
          <div>
            <SectionTitle sub="Platinum blonde variations">Hair Style</SectionTitle>
            <CardSelect options={hairStyles} value={scene.hair} onChange={(v) => set('hair', v)} columns={2} />
          </div>
          <div>
            <SectionTitle sub="Dark & alt makeup looks">Makeup</SectionTitle>
            <CardSelect options={makeupStyles} value={scene.makeup} onChange={(v) => set('makeup', v)} columns={2} />
          </div>
          <div>
            <SectionTitle sub="Goth, alt, cozy outfits">Outfit</SectionTitle>
            <CardSelect options={outfits} value={scene.outfit} onChange={(v) => set('outfit', v)} columns={2} />
          </div>
          <div>
            <SectionTitle sub="Select multiple — these stack">Accessories</SectionTitle>
            <ChipSelect options={accessories} selected={scene.accessories} onChange={(v) => set('accessories', v)} />
          </div>
        </div>
      </AccordionSection>

      {/* ── Action ── */}
      <AccordionSection id="action" title="Action / Pose" icon="🎭" filled={!!scene.action} openSections={openSections} toggleSection={toggleSection} defaultOpen>
        <SectionTitle sub="What is she doing? (no talking, all silent)">Action</SectionTitle>
        <CardSelect options={actions} value={scene.action} onChange={(v) => set('action', v)} columns={2} />
      </AccordionSection>

      {/* ── Setting ── */}
      <AccordionSection id="setting" title="Location & Mood" icon="📍" filled={!!(scene.location || scene.lighting || scene.mood)} openSections={openSections} toggleSection={toggleSection} defaultOpen>
        <div className="space-y-5">
          <div>
            <SectionTitle sub="Where is this scene set?">Location</SectionTitle>
            <CardSelect options={locations} value={scene.location} onChange={(v) => set('location', v)} columns={2} />
          </div>
          <div>
            <SectionTitle sub="Lighting defines the vibe">Lighting</SectionTitle>
            <CardSelect options={lightingOptions} value={scene.lighting} onChange={(v) => set('lighting', v)} columns={2} />
          </div>
          <div>
            <SectionTitle sub="Overall emotional feeling">Mood</SectionTitle>
            <CardSelect options={moods} value={scene.mood} onChange={(v) => set('mood', v)} columns={2} />
          </div>
        </div>
      </AccordionSection>

      {/* ── Camera ── */}
      <AccordionSection id="camera" title="Camera Movement" icon="🎥" filled={!!scene.camera} openSections={openSections} toggleSection={toggleSection} defaultOpen>
        <SectionTitle sub="How the camera behaves">Camera</SectionTitle>
        <CardSelect options={cameraMovements} value={scene.camera} onChange={(v) => set('camera', v)} columns={2} />
      </AccordionSection>

      {/* ── Director Cinematography ── */}
      {directorMode && (
        <>
          <AccordionSection
            id="director_cinematography"
            title="Director: Cinematography"
            icon="🎬"
            badge="DIRECTOR"
            filled={!!(scene.shotType || scene.lens || scene.composition)}
            openSections={openSections}
            toggleSection={toggleSection}
            defaultOpen
          >
            <div className="space-y-5">
              <div>
                <SectionTitle sub="How tight or wide is the frame?" badge="PRO">Shot Type / Framing</SectionTitle>
                <CardSelect options={directorShotTypes} value={scene.shotType} onChange={(v) => set('shotType', v)} columns={2} showDesc />
              </div>
              <div>
                <SectionTitle sub="Simulated lens focal length — affects bokeh, compression, distortion" badge="PRO">Lens Simulation</SectionTitle>
                <CardSelect options={directorLenses} value={scene.lens} onChange={(v) => set('lens', v)} columns={2} showDesc />
              </div>
              <div>
                <SectionTitle sub="How is the subject placed in the frame?" badge="PRO">Composition</SectionTitle>
                <CardSelect options={directorCompositions} value={scene.composition} onChange={(v) => set('composition', v)} columns={2} showDesc />
              </div>
            </div>
          </AccordionSection>

          <AccordionSection
            id="director_grading"
            title="Director: Color & Pacing"
            icon="🎨"
            badge="DIRECTOR"
            filled={!!(scene.colorGrade || scene.pacing)}
            openSections={openSections}
            toggleSection={toggleSection}
            defaultOpen
          >
            <div className="space-y-5">
              <div>
                <SectionTitle sub="Color treatment / grading style" badge="PRO">Color Grade</SectionTitle>
                <CardSelect options={directorColorGrades} value={scene.colorGrade} onChange={(v) => set('colorGrade', v)} columns={2} showDesc />
              </div>
              <div>
                <SectionTitle sub="Speed and rhythm of the scene" badge="PRO">Pacing</SectionTitle>
                <CardSelect options={directorPacings} value={scene.pacing} onChange={(v) => set('pacing', v)} columns={2} showDesc />
              </div>
              <div>
                <SectionTitle sub="End-of-clip transition (useful for multi-scene)">Transition</SectionTitle>
                <CardSelect options={directorTransitions} value={scene.transition} onChange={(v) => set('transition', v)} columns={2} />
              </div>
              <div>
                <SectionTitle sub="Free-form notes — will be appended to prompt">Director Notes</SectionTitle>
                <textarea
                  value={scene.directorNotes}
                  onChange={(e) => set('directorNotes', e.target.value)}
                  placeholder="e.g., 'Focus pull from candle flame to her eyes at 3 seconds', 'Wind picks up halfway through'..."
                  className="w-full rounded-lg border border-gray-700/60 bg-gray-800/40 px-3 py-2.5 text-sm text-gray-300 placeholder-gray-600 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500/30 transition-all resize-none"
                  rows={3}
                />
              </div>
            </div>
          </AccordionSection>
        </>
      )}
    </div>
  );
}

/* ── Platform Knowledge Modal ────────────────────────── */
function PlatformKnowledgePanel({ platformId, onClose }: { platformId: string; onClose: () => void }) {
  const guide = platformGuides.find((p) => p.id === platformId);
  if (!guide) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 overflow-y-auto">
      {/* backdrop */}
      <div className="fixed inset-0 z-[51] bg-black/80 backdrop-blur-sm" onClick={onClose} />
      {/* content */}
      <div className="relative z-[52] w-full max-w-2xl rounded-2xl border border-purple-800/40 bg-gray-950 shadow-2xl shadow-purple-900/20 overflow-hidden">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-gray-950/95 backdrop-blur border-b border-gray-800/60 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{guide.icon}</span>
            <div>
              <h2 className="text-lg font-black text-white">{guide.name}</h2>
              <p className="text-xs text-gray-500">{guide.description}</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg border border-gray-700 bg-gray-800/50 p-2 text-gray-400 hover:text-white transition-colors cursor-pointer">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Specs */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-purple-400 mb-3">📊 Technical Specifications</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {guide.specs.map((spec, i) => (
                <div key={i} className="rounded-lg border border-gray-800/60 bg-gray-900/50 px-3 py-2">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">{spec.label}</p>
                  <p className="text-sm text-gray-200 font-medium">{spec.value}</p>
                </div>
              ))}
            </div>
          </div>
          {/* Prompt Tips */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-purple-400 mb-3">💡 Prompt Writing Tips</h3>
            <div className="space-y-1.5">
              {guide.promptTips.map((tip, i) => (
                <div key={i} className="flex gap-2 text-sm text-gray-300">
                  <span className="text-purple-500 font-bold mt-0.5 shrink-0">▸</span>
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Steps */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-purple-400 mb-3">📋 Step-by-Step Usage</h3>
            <div className="space-y-1.5">
              {guide.stepByStep.map((step, i) => (
                <div key={i} className="flex gap-3 text-sm text-gray-300">
                  <span className="shrink-0 flex items-center justify-center h-5 w-5 rounded-full bg-purple-600/30 text-[10px] font-bold text-purple-300">{i + 1}</span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Best For / Avoid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-green-400 mb-2">✅ Best For</h3>
              <div className="space-y-1">
                {guide.bestFor.map((item, i) => (
                  <p key={i} className="text-xs text-gray-400 flex gap-2"><span className="text-green-500">✓</span>{item}</p>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-red-400 mb-2">⚠️ Avoid</h3>
              <div className="space-y-1">
                {guide.avoid.map((item, i) => (
                  <p key={i} className="text-xs text-gray-400 flex gap-2"><span className="text-red-500">✗</span>{item}</p>
                ))}
              </div>
            </div>
          </div>
          {/* Pro Tips */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-3">🏆 Pro Tips & Secrets</h3>
            <div className="space-y-2">
              {guide.proTips.map((tip, i) => (
                <div key={i} className="rounded-lg border border-amber-800/30 bg-amber-950/20 px-3 py-2 text-sm text-amber-200/80">
                  {tip}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════ */
/*  MAIN APP                                             */
/* ═══════════════════════════════════════════════════════ */
export function App() {
  const [aiPlatform, setAiPlatform] = useState('kling3');
  const [socialPlatform, setSocialPlatform] = useState('tiktok');
  const [sceneMode, setSceneMode] = useState<'single' | 'multi'>('single');
  const [scenes, setScenes] = useState<SceneConfig[]>([{ ...defaultScene }]);
  const [activeSceneIdx, setActiveSceneIdx] = useState(0);
  const [selectedBoosters, setSelectedBoosters] = useState<string[]>([]);
  const [generatedPrompts, setGeneratedPrompts] = useState<string[]>([]);
  const [showVariations, setShowVariations] = useState(false);
  const [variations, setVariations] = useState<string[]>([]);
  const [copied, setCopied] = useState<string | null>(null);
  const [showPlatformGuide, setShowPlatformGuide] = useState(false);
  const [directorMode, setDirectorMode] = useState(false);
  const outputRef = useRef<HTMLDivElement>(null);

  const currentPlatform = aiPlatforms.find((p) => p.id === aiPlatform)!;
  const currentSocial = socialPlatforms.find((p) => p.id === socialPlatform)!;

  /* ── FIELD-LEVEL SCENE UPDATE (fixes stale-state bug) ── */
  const updateSceneField = useCallback(
    (idx: number, key: keyof SceneConfig, value: SceneConfig[keyof SceneConfig]) => {
      setScenes((prev) =>
        prev.map((s, i) => (i === idx ? { ...s, [key]: value } : s)),
      );
    },
    [],
  );

  /* (replaceScene removed — templates use setScenes directly) */

  const addScene = useCallback(() => {
    setScenes((prev) => {
      if (prev.length >= 4) return prev;
      return [...prev, { ...defaultScene }];
    });
    setActiveSceneIdx((prev) => prev + 1);
  }, []);

  const removeScene = useCallback((idx: number) => {
    setScenes((prev) => {
      if (prev.length <= 1) return prev;
      return prev.filter((_, i) => i !== idx);
    });
    setActiveSceneIdx((prev) => Math.max(0, prev >= idx ? prev - 1 : prev));
  }, []);

  /* ── Generate ── */
  const handleGenerate = useCallback(() => {
    const prompts = scenes.map((scene) =>
      generatePrompt(scene, selectedBoosters, aiPlatform, socialPlatform, directorMode),
    );
    if (sceneMode === 'multi' && scenes.length > 1) {
      setGeneratedPrompts(prompts.map((p, i) => `── Scene ${i + 1}/${scenes.length} ──\n${p}`));
    } else {
      setGeneratedPrompts([prompts[0]]);
    }
    setShowVariations(false);
    setVariations([]);
    setTimeout(() => outputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
  }, [scenes, selectedBoosters, aiPlatform, socialPlatform, directorMode, sceneMode]);

  /* ── Variations ── */
  const handleVariations = useCallback(() => {
    const vars = generateVariations(scenes[0], selectedBoosters, aiPlatform, socialPlatform, directorMode, 3);
    setVariations(vars);
    setShowVariations(true);
  }, [scenes, selectedBoosters, aiPlatform, socialPlatform, directorMode]);

  /* ── Randomize ── */
  const handleRandomize = useCallback(() => {
    if (sceneMode === 'single') {
      setScenes([randomScene(directorMode)]);
      setActiveSceneIdx(0);
    } else {
      const count = 2 + Math.floor(Math.random() * 2);
      setScenes(Array.from({ length: count }, () => randomScene(directorMode)));
      setActiveSceneIdx(0);
    }
    setSelectedBoosters(randomBoosters(directorMode));
  }, [sceneMode, directorMode]);

  /* ── Apply template ── */
  const applyTemplate = useCallback((templateId: string) => {
    const tmpl = templates.find((t) => t.id === templateId);
    if (!tmpl) return;
    setScenes([{ ...tmpl.scene }]);
    setSelectedBoosters([...tmpl.boosters]);
    setSceneMode('single');
    setActiveSceneIdx(0);
    if (tmpl.directorMode) setDirectorMode(true);
  }, []);

  /* ── Apply director preset ── */
  const applyDirectorPreset = useCallback(
    (presetId: string) => {
      const preset = directorPresets.find((p) => p.id === presetId);
      if (!preset) return;
      setScenes((prev) =>
        prev.map((s, i) => (i === activeSceneIdx ? { ...s, ...preset.settings } : s)),
      );
      setSelectedBoosters((prev) => [...new Set([...prev, ...preset.recommendedBoosters])]);
    },
    [activeSceneIdx],
  );

  /* ── Copy ── */
  const copyToClipboard = useCallback(async (text: string, id: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  }, []);

  /* ── Keep activeSceneIdx valid ── */
  useEffect(() => {
    if (activeSceneIdx >= scenes.length) setActiveSceneIdx(Math.max(0, scenes.length - 1));
  }, [scenes.length, activeSceneIdx]);

  /* ── Single mode trims to one scene ── */
  useEffect(() => {
    if (sceneMode === 'single') setScenes((prev) => (prev.length > 1 ? [prev[0]] : prev));
  }, [sceneMode]);

  /* ── Field count ── */
  const filledCount = scenes.reduce((acc, scene) => {
    let c = 0;
    if (scene.concept) c++;
    if (scene.hair) c++;
    if (scene.makeup) c++;
    if (scene.outfit) c++;
    if (scene.accessories.length) c++;
    if (scene.action) c++;
    if (scene.location) c++;
    if (scene.camera) c++;
    if (scene.lighting) c++;
    if (scene.mood) c++;
    if (directorMode) {
      if (scene.shotType) c++;
      if (scene.lens) c++;
      if (scene.composition) c++;
      if (scene.colorGrade) c++;
      if (scene.pacing) c++;
    }
    return acc + c;
  }, 0);

  const currentNegativePrompt = negativePrompts[aiPlatform as keyof typeof negativePrompts];
  const currentScene = scenes[activeSceneIdx] ?? scenes[0];

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* BG blurs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-900/20 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-20 w-80 h-80 bg-pink-900/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-violet-900/10 rounded-full blur-3xl" />
      </div>

      {/* Modal */}
      {showPlatformGuide && (
        <PlatformKnowledgePanel platformId={aiPlatform} onClose={() => setShowPlatformGuide(false)} />
      )}

      <div className="relative z-10 mx-auto max-w-3xl px-4 py-6 pb-32">

        {/* ═══ HEADER ═══ */}
        <header className="mb-8 text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <span className="text-4xl">🖤</span>
            <h1 className="bg-gradient-to-r from-purple-300 via-pink-300 to-purple-400 bg-clip-text text-3xl font-black tracking-tight text-transparent sm:text-4xl">
              PROMPT FORGE
            </h1>
            <span className="rounded-full bg-amber-600/20 border border-amber-500/30 px-2 py-0.5 text-[10px] font-bold text-amber-400">v2</span>
          </div>
          <p className="text-sm text-gray-500 max-w-lg mx-auto">
            AI Video Prompt Generator · Cozy Goth Platinum Blonde Alt Model
          </p>
          <p className="text-xs text-gray-600 mt-1">
            Kling AI 3.0 & Seedance Pro 2 · Director Mode · No-Talking Content · TikTok & Instagram
          </p>

          <div className="mt-4 flex items-center justify-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={handleRandomize}
              className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-purple-500/20 transition hover:shadow-purple-500/40 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <span>🎲</span> Randomize
            </button>
            <button
              type="button"
              onClick={() => setShowPlatformGuide(true)}
              className="flex items-center gap-1.5 rounded-lg border border-gray-700 bg-gray-800/50 px-3 py-2 text-sm text-gray-400 transition hover:text-gray-200 hover:border-purple-600/50 cursor-pointer"
            >
              <span>📖</span> {currentPlatform.name} Guide
            </button>
          </div>
        </header>

        {/* ═══ DIRECTOR MODE TOGGLE ═══ */}
        <section className="mb-6">
          <div
            className={cn(
              'rounded-xl border p-4 transition-all duration-300',
              directorMode
                ? 'border-amber-500/50 bg-gradient-to-r from-amber-950/30 to-purple-950/30 shadow-lg shadow-amber-500/10'
                : 'border-gray-800 bg-gray-900/40',
            )}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🎬</span>
                <div>
                  <h3 className="text-sm font-bold text-gray-200 flex items-center gap-2">
                    Professional Director Mode
                    <span className="rounded bg-amber-600/30 border border-amber-500/40 px-1.5 py-0 text-[9px] font-bold text-amber-300">PRO</span>
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Add shot types, lens simulation, composition rules, color grading & pacing
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDirectorMode((p) => !p)}
                className={cn(
                  'relative w-14 h-7 rounded-full transition-all duration-300 cursor-pointer shrink-0',
                  directorMode ? 'bg-amber-600' : 'bg-gray-700',
                )}
                aria-label="Toggle Director Mode"
              >
                <span
                  className={cn(
                    'absolute top-1 h-5 w-5 rounded-full bg-white shadow-md transition-all duration-300',
                    directorMode ? 'left-8' : 'left-1',
                  )}
                />
              </button>
            </div>

            {directorMode && (
              <div className="mt-4 pt-4 border-t border-amber-800/30">
                <p className="text-xs font-bold uppercase tracking-widest text-amber-400/70 mb-3">
                  🎯 Director Style Presets — click to apply settings
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {directorPresets.map((preset) => (
                    <button
                      type="button"
                      key={preset.id}
                      onClick={() => applyDirectorPreset(preset.id)}
                      className="group rounded-lg border border-amber-800/30 bg-amber-950/20 p-2.5 text-left transition-all hover:border-amber-500/50 hover:bg-amber-900/20 active:scale-[0.97] cursor-pointer"
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="text-base">{preset.icon}</span>
                        <span className="text-xs font-bold text-amber-200/80 group-hover:text-amber-200">{preset.name}</span>
                      </div>
                      <p className="mt-1 text-[10px] text-gray-500 leading-tight">{preset.description}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ═══ AI PLATFORM ═══ */}
        <section className="mb-6">
          <SectionTitle sub="Which AI tool will generate the video?">🤖 AI Platform</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {aiPlatforms.map((p) => (
              <div
                key={p.id}
                role="button"
                tabIndex={0}
                onClick={() => setAiPlatform(p.id)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setAiPlatform(p.id); } }}
                className={cn(
                  'rounded-xl border p-4 text-left transition-all duration-200 cursor-pointer select-none active:scale-[0.98]',
                  aiPlatform === p.id
                    ? 'border-purple-500 bg-purple-500/15 shadow-lg shadow-purple-500/10'
                    : 'border-gray-800 bg-gray-900/40 hover:border-gray-700',
                )}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">{p.icon}</span>
                  <span className="font-bold text-sm">{p.name}</span>
                  {aiPlatform === p.id && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowPlatformGuide(true);
                      }}
                      className="ml-auto text-[10px] text-purple-400 hover:text-purple-300 underline cursor-pointer"
                    >
                      Full Guide →
                    </button>
                  )}
                </div>
                <p className="text-xs text-gray-500">{p.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ SOCIAL PLATFORM ═══ */}
        <section className="mb-6">
          <SectionTitle sub="Where will this content be posted?">📱 Target Platform</SectionTitle>
          <div className="grid grid-cols-3 gap-2">
            {socialPlatforms.map((p) => (
              <button
                type="button"
                key={p.id}
                onClick={() => setSocialPlatform(p.id)}
                className={cn(
                  'rounded-lg border p-3 text-center transition-all duration-200 cursor-pointer active:scale-[0.96]',
                  socialPlatform === p.id
                    ? 'border-purple-500 bg-purple-500/15'
                    : 'border-gray-800 bg-gray-900/40 hover:border-gray-700',
                )}
              >
                <span className="text-lg">{p.icon}</span>
                <p className="text-xs font-semibold mt-1">{p.name}</p>
                <p className="text-[10px] text-gray-500">{p.ratio}</p>
              </button>
            ))}
          </div>
          <p className="mt-2 text-[10px] text-gray-600 text-center">Duration: {currentSocial.duration}</p>
        </section>

        {/* ═══ SCENE MODE ═══ */}
        <section className="mb-6">
          <SectionTitle sub="One clip or multiple scenes to edit together">🎞️ Scene Mode</SectionTitle>
          <div className="flex rounded-lg border border-gray-800 overflow-hidden">
            {(['single', 'multi'] as const).map((mode) => (
              <button
                type="button"
                key={mode}
                onClick={() => setSceneMode(mode)}
                className={cn(
                  'flex-1 py-2.5 text-sm font-semibold transition-all cursor-pointer',
                  sceneMode === mode
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-900/50 text-gray-400 hover:text-gray-200',
                )}
              >
                {mode === 'single' ? 'Single Scene' : 'Multi-Scene (up to 4)'}
              </button>
            ))}
          </div>

          {sceneMode === 'multi' && (
            <div className="mt-3 flex items-center gap-2 flex-wrap">
              {scenes.map((_, i) => (
                <div key={i} className="flex items-center">
                  <button
                    type="button"
                    onClick={() => setActiveSceneIdx(i)}
                    className={cn(
                      'rounded-l-lg border px-3 py-1.5 text-xs font-bold transition-all cursor-pointer',
                      activeSceneIdx === i
                        ? 'border-purple-500 bg-purple-500/20 text-purple-300'
                        : 'border-gray-700 bg-gray-800/40 text-gray-500 hover:text-gray-300',
                    )}
                  >
                    Scene {i + 1}
                  </button>
                  {scenes.length > 1 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeScene(i);
                      }}
                      className={cn(
                        'rounded-r-lg border border-l-0 px-2 py-1.5 text-xs transition-all cursor-pointer',
                        activeSceneIdx === i
                          ? 'border-purple-500 bg-purple-500/10 text-red-400 hover:text-red-300'
                          : 'border-gray-700 bg-gray-800/40 text-gray-600 hover:text-red-400',
                      )}
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
              {scenes.length < 4 && (
                <button
                  type="button"
                  onClick={addScene}
                  className="rounded-lg border border-dashed border-gray-700 px-3 py-1.5 text-xs text-gray-500 hover:border-purple-500 hover:text-purple-400 transition-all cursor-pointer"
                >
                  + Add Scene
                </button>
              )}
            </div>
          )}
        </section>

        {/* ═══ QUICK TEMPLATES ═══ */}
        <section className="mb-6">
          <SectionTitle sub="One-click presets — includes Director's Cut templates">⚡ Quick Templates</SectionTitle>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {templates.map((t) => (
              <button
                type="button"
                key={t.id}
                onClick={() => applyTemplate(t.id)}
                className={cn(
                  'group rounded-lg border p-3 text-left transition-all cursor-pointer active:scale-[0.97]',
                  t.directorMode
                    ? 'border-amber-800/40 bg-amber-950/10 hover:border-amber-500/50 hover:bg-amber-900/10'
                    : 'border-gray-800 bg-gray-900/40 hover:border-purple-500/50 hover:bg-purple-500/5',
                )}
              >
                <div className="flex items-center gap-1">
                  <span className="text-lg">{t.icon}</span>
                  {t.directorMode && (
                    <span className="text-[9px] font-bold text-amber-500 bg-amber-600/20 rounded px-1">DIR</span>
                  )}
                </div>
                <p
                  className={cn(
                    'mt-1 text-xs font-bold transition-colors',
                    t.directorMode
                      ? 'text-amber-200/80 group-hover:text-amber-200'
                      : 'text-gray-300 group-hover:text-purple-300',
                  )}
                >
                  {t.name}
                </p>
                <p className="mt-0.5 text-[10px] text-gray-600 leading-tight">{t.description}</p>
              </button>
            ))}
          </div>
        </section>

        {/* ═══ SCENE EDITOR ═══ */}
        <section className="mb-6">
          <SceneEditor
            scene={currentScene}
            sceneIndex={activeSceneIdx}
            onFieldChange={updateSceneField}
            multiLabel={sceneMode === 'multi'}
            directorMode={directorMode}
          />
        </section>

        {/* ═══ BOOSTERS ═══ */}
        <section className="mb-6">
          <SectionTitle sub="Quality, style & effect modifiers to supercharge your prompt">🚀 Boosters</SectionTitle>
          <div className="rounded-xl border border-gray-800/60 bg-gray-900/50 p-4 space-y-4">
            <BoosterSection category="quality" label="Quality" icon="💎" items={boosters} selected={selectedBoosters} onChange={setSelectedBoosters} />
            <BoosterSection category="style" label="Visual Style" icon="🎨" items={boosters} selected={selectedBoosters} onChange={setSelectedBoosters} />
            <BoosterSection category="motion" label="Motion & Effects" icon="💨" items={boosters} selected={selectedBoosters} onChange={setSelectedBoosters} />
            <BoosterSection category="aesthetic" label="Trending Aesthetics 2025-2026" icon="✨" items={boosters} selected={selectedBoosters} onChange={setSelectedBoosters} />
            {directorMode && (
              <BoosterSection category="director" label="Director / Cinematic" icon="🎬" items={boosters} selected={selectedBoosters} onChange={setSelectedBoosters} />
            )}
          </div>
        </section>

        {/* ═══ GENERATE BUTTON ═══ */}
        <section className="mb-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleGenerate}
              disabled={filledCount === 0}
              className={cn(
                'flex-1 rounded-xl py-4 text-base font-black uppercase tracking-wider transition-all duration-300 cursor-pointer',
                filledCount > 0
                  ? 'bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 text-white shadow-xl shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-[1.02] active:scale-[0.98]'
                  : 'bg-gray-800 text-gray-600 cursor-not-allowed',
              )}
            >
              {directorMode ? '🎬' : '✨'} Generate{directorMode ? " Director's " : ' '}Prompt
              {sceneMode === 'multi' && scenes.length > 1 ? 's' : ''}
            </button>
            <div className="text-center">
              <div className="text-2xl font-black text-purple-400">{filledCount}</div>
              <div className="text-[9px] text-gray-600 uppercase">fields</div>
            </div>
          </div>
        </section>

        {/* ═══ OUTPUT ═══ */}
        {generatedPrompts.length > 0 && (
          <section ref={outputRef} className="mb-8 space-y-4">
            <SectionTitle
              sub={`Formatted for ${currentPlatform.name} · ${currentSocial.name}${directorMode ? ' · Director Mode' : ''}`}
              badge={directorMode ? 'DIRECTOR' : undefined}
            >
              📋 Generated Prompt{generatedPrompts.length > 1 ? 's' : ''}
            </SectionTitle>

            {/* Main prompts */}
            <div className="space-y-3">
              {generatedPrompts.map((prompt, i) => (
                <div
                  key={i}
                  className={cn(
                    'rounded-xl border p-4',
                    directorMode
                      ? 'border-amber-800/40 bg-gradient-to-b from-amber-950/20 to-purple-950/20'
                      : 'border-purple-800/40 bg-purple-950/30',
                  )}
                >
                  <pre className="whitespace-pre-wrap text-sm leading-relaxed text-purple-100 font-mono">
                    {prompt}
                  </pre>
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => copyToClipboard(prompt, `prompt-${i}`)}
                      className={cn(
                        'rounded-lg px-3 py-1.5 text-xs font-bold transition-all cursor-pointer active:scale-95',
                        copied === `prompt-${i}`
                          ? 'bg-green-600 text-white'
                          : 'bg-purple-600/30 text-purple-300 hover:bg-purple-600/50',
                      )}
                    >
                      {copied === `prompt-${i}` ? '✅ Copied!' : '📋 Copy This Prompt'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Actions row */}
            <div className="flex gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => copyToClipboard(generatedPrompts.join('\n\n'), 'all')}
                className={cn(
                  'flex-1 rounded-lg py-3 text-sm font-bold transition-all duration-200 cursor-pointer active:scale-[0.97]',
                  copied === 'all' ? 'bg-green-600 text-white' : 'bg-purple-600 text-white hover:bg-purple-500',
                )}
              >
                {copied === 'all' ? '✅ Copied to Clipboard!' : '📋 Copy All Prompts'}
              </button>
              <button
                type="button"
                onClick={handleGenerate}
                className="rounded-lg border border-gray-700 bg-gray-800/50 px-4 py-3 text-sm text-gray-400 hover:text-white transition-all cursor-pointer active:scale-95"
                title="Regenerate"
              >
                🔄
              </button>
              {sceneMode === 'single' && (
                <button
                  type="button"
                  onClick={handleVariations}
                  className="rounded-lg border border-purple-700/40 bg-purple-900/20 px-4 py-3 text-sm text-purple-400 hover:text-purple-300 hover:border-purple-600/60 transition-all cursor-pointer active:scale-95"
                  title="Generate 3 prompt variations"
                >
                  🔀 Variations
                </button>
              )}
            </div>

            {/* Variations */}
            {showVariations && variations.length > 1 && (
              <div className="mt-4">
                <SectionTitle sub="Same scene, slightly different wording — AI gives different results for each">
                  🔀 Prompt Variations
                </SectionTitle>
                <div className="space-y-3">
                  {variations.map((v, i) => (
                    <div key={i} className="rounded-xl border border-indigo-800/30 bg-indigo-950/20 p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="rounded-full bg-indigo-600/30 px-2 py-0.5 text-[10px] font-bold text-indigo-300">
                          Variation {i + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => copyToClipboard(v, `var-${i}`)}
                          className={cn(
                            'rounded px-2 py-0.5 text-[10px] font-bold transition-all cursor-pointer',
                            copied === `var-${i}`
                              ? 'bg-green-600 text-white'
                              : 'bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600/40',
                          )}
                        >
                          {copied === `var-${i}` ? '✅' : '📋 Copy'}
                        </button>
                      </div>
                      <pre className="whitespace-pre-wrap text-xs leading-relaxed text-indigo-100/80 font-mono">{v}</pre>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Platform usage guide */}
            <div className="rounded-xl border border-gray-800/40 bg-gray-900/40 p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-500">
                  How to use in {currentPlatform.name}
                </p>
                <button
                  type="button"
                  onClick={() => setShowPlatformGuide(true)}
                  className="text-[10px] text-purple-400 hover:text-purple-300 underline cursor-pointer"
                >
                  Full Guide →
                </button>
              </div>
              {aiPlatform === 'kling3' ? (
                <ol className="space-y-1 text-xs text-gray-500">
                  <li className="flex gap-2"><span className="text-purple-500 font-bold">1.</span> Open Kling AI 3.0 → Video Generation → "Text to Video"</li>
                  <li className="flex gap-2"><span className="text-purple-500 font-bold">2.</span> Paste the prompt into the description field</li>
                  <li className="flex gap-2"><span className="text-purple-500 font-bold">3.</span> Set aspect ratio to <strong className="text-gray-400">9:16</strong> (vertical)</li>
                  <li className="flex gap-2"><span className="text-purple-500 font-bold">4.</span> Duration: <strong className="text-gray-400">5–10 seconds</strong></li>
                  <li className="flex gap-2"><span className="text-purple-500 font-bold">5.</span> Quality: <strong className="text-gray-400">{directorMode ? 'Master' : 'Professional'}</strong> mode</li>
                  <li className="flex gap-2"><span className="text-purple-500 font-bold">6.</span> Motion Intensity: <strong className="text-gray-400">Medium</strong> (avoid High — causes distortion)</li>
                  <li className="flex gap-2"><span className="text-purple-500 font-bold">7.</span> Paste the negative prompt below into the negative prompt field</li>
                  <li className="flex gap-2"><span className="text-purple-500 font-bold">8.</span> Optional: Upload a reference face image for character consistency across clips</li>
                  <li className="flex gap-2"><span className="text-purple-500 font-bold">9.</span> Generate 3-4 times — pick the best result (outputs vary)</li>
                </ol>
              ) : (
                <ol className="space-y-1 text-xs text-gray-500">
                  <li className="flex gap-2"><span className="text-purple-500 font-bold">1.</span> Open Seedance Pro 2 → "Create Video" → "Text to Video"</li>
                  <li className="flex gap-2"><span className="text-purple-500 font-bold">2.</span> Paste the prompt into the text field</li>
                  <li className="flex gap-2"><span className="text-purple-500 font-bold">3.</span> Set resolution to <strong className="text-gray-400">9:16 vertical</strong></li>
                  <li className="flex gap-2"><span className="text-purple-500 font-bold">4.</span> Duration: <strong className="text-gray-400">5–8 seconds</strong></li>
                  <li className="flex gap-2"><span className="text-purple-500 font-bold">5.</span> Enable <strong className="text-gray-400">High Quality</strong> rendering</li>
                  <li className="flex gap-2"><span className="text-purple-500 font-bold">6.</span> Add the negative prompt to reduce artifacts</li>
                  <li className="flex gap-2"><span className="text-purple-500 font-bold">7.</span> Optional: Use Image-to-Video with a clear face reference for consistency</li>
                  <li className="flex gap-2"><span className="text-purple-500 font-bold">8.</span> Seedance excels at motion — lean into hair flips, walking, body sway</li>
                </ol>
              )}
            </div>

            {/* Negative Prompt */}
            <div className="rounded-xl border border-red-900/30 bg-red-950/20 p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-bold uppercase tracking-widest text-red-400/70">
                  Negative Prompt — {currentPlatform.name}
                </p>
                <button
                  type="button"
                  onClick={() => copyToClipboard(currentNegativePrompt, 'negative')}
                  className={cn(
                    'rounded-md border px-3 py-1 text-[10px] font-semibold transition-colors cursor-pointer',
                    copied === 'negative'
                      ? 'border-green-600 bg-green-600/20 text-green-400'
                      : 'border-red-900/40 bg-red-900/20 text-red-400/60 hover:text-red-300',
                  )}
                >
                  {copied === 'negative' ? '✅ Copied!' : '📋 Copy'}
                </button>
              </div>
              <p className="text-xs text-red-300/50 font-mono leading-relaxed">{currentNegativePrompt}</p>
            </div>

            {/* Pro Tips */}
            <div className="rounded-xl border border-amber-800/30 bg-amber-950/15 p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-amber-400/70 mb-3">
                🏆 Pro Tips for This Platform
              </p>
              <div className="space-y-2">
                {platformGuides
                  .find((p) => p.id === aiPlatform)
                  ?.proTips.slice(0, 4)
                  .map((tip, i) => (
                    <p key={i} className="text-xs text-amber-200/60">{tip}</p>
                  ))}
              </div>
            </div>
          </section>
        )}

        {/* ═══ FOOTER ═══ */}
        <footer className="text-center text-[10px] text-gray-700 space-y-1 pb-8">
          <p>Prompt Forge v2 · Professional Director Mode · AI Video Prompt Generator</p>
          <p>Kling AI 3.0 (Kuaishou) · Seedance Pro 2 (ByteDance) · Platform-Specific Formatting</p>
          <p>All prompts enforce silent content — no talking, no speech, no lip movement</p>
        </footer>
      </div>
    </div>
  );
}
