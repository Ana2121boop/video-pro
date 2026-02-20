// ═══════════════════════════════════════════════════════
//  PROMPT FORGE v2 — Data & Logic
//  Cozy Goth Platinum Blonde Alt Model · Director Mode
// ═══════════════════════════════════════════════════════

export type OptionItem = {
  id: string;
  label: string;
  prompt: string;
  promptSeedance?: string; // alternate phrasing for Seedance
  icon?: string;
  trending?: boolean;
  desc?: string;
};

export type BoosterItem = OptionItem & {
  category: 'quality' | 'style' | 'motion' | 'aesthetic' | 'director';
};

export type SceneConfig = {
  concept: string;
  hair: string;
  makeup: string;
  outfit: string;
  accessories: string[];
  action: string;
  location: string;
  camera: string;
  lighting: string;
  mood: string;
  // Director mode fields
  shotType: string;
  lens: string;
  composition: string;
  colorGrade: string;
  pacing: string;
  transition: string;
  directorNotes: string;
};

export type DirectorPreset = {
  id: string;
  name: string;
  icon: string;
  description: string;
  settings: Partial<SceneConfig>;
  recommendedBoosters: string[];
};

export type TemplatePreset = {
  id: string;
  name: string;
  icon: string;
  description: string;
  scene: SceneConfig;
  boosters: string[];
  directorMode?: boolean;
};

export type PlatformGuide = {
  id: string;
  name: string;
  icon: string;
  description: string;
  specs: { label: string; value: string }[];
  promptTips: string[];
  stepByStep: string[];
  bestFor: string[];
  avoid: string[];
  proTips: string[];
};

// ─── Defaults ───────────────────────────────────────────

export const defaultScene: SceneConfig = {
  concept: '',
  hair: '',
  makeup: '',
  outfit: '',
  accessories: [],
  action: '',
  location: '',
  camera: '',
  lighting: '',
  mood: '',
  shotType: '',
  lens: '',
  composition: '',
  colorGrade: '',
  pacing: '',
  transition: '',
  directorNotes: '',
};

// ─── Platform Knowledge Base (Research-Based) ───────────

export const platformGuides: PlatformGuide[] = [
  {
    id: 'kling3',
    name: 'Kling AI 3.0',
    icon: '🎬',
    description: 'By Kuaishou — Industry-leading photorealistic video generation with precise camera control and cinematic quality.',
    specs: [
      { label: 'Max Duration', value: 'Up to 2 min (extendable 5-10s clips)' },
      { label: 'Resolution', value: 'Up to 1080p (1920×1080)' },
      { label: 'Aspect Ratios', value: '16:9 · 9:16 · 1:1' },
      { label: 'Quality Modes', value: 'Standard · Professional · Master' },
      { label: 'Motion Control', value: 'Low · Medium · High intensity' },
      { label: 'Input Modes', value: 'Text-to-Video · Image-to-Video · Video Extend' },
      { label: 'CFG Scale', value: 'Adjustable prompt adherence strength' },
      { label: 'Negative Prompt', value: 'Supported — reduces unwanted elements' },
      { label: 'Reference Image', value: 'Upload face/character for consistency' },
      { label: 'Camera Keywords', value: 'dolly, orbit, zoom, tilt, pan, tracking, static' },
    ],
    promptTips: [
      'Put subject description FIRST — Kling prioritizes the beginning of prompts',
      'Use present continuous tense: "she is walking" not "she walks"',
      'Explicitly name camera movements with Kling keywords: "slow dolly push in", "camera orbits around"',
      'Keep prompts under 2000 characters for best results',
      'Use comma-separated modifier tags at the end for style',
      'Specify lighting direction: "lit from the left", "backlit", "top-down light"',
      'Add "first person POV" or "selfie angle" for close-up influencer content',
      'Mention "closed mouth, not talking" to prevent lip movement artifacts',
      'For character consistency: upload a reference face image in Image-to-Video mode',
      'Use Master mode for best quality (uses more credits)',
    ],
    stepByStep: [
      'Open Kling AI 3.0 → Choose "Video Generation"',
      'Select "Text to Video" (or "Image to Video" if using a reference face)',
      'Paste the generated prompt into the description field',
      'Set aspect ratio to 9:16 (vertical) for TikTok/Reels',
      'Choose duration: 5s for single clips, 10s for longer scenes',
      'Set quality mode to "Professional" or "Master"',
      'Adjust Motion Intensity: Medium for most content, Low for subtle scenes',
      'Paste the negative prompt in the negative prompt field',
      'Click Generate and wait ~2-4 minutes',
      'Review result — use "Extend" to chain multiple clips if needed',
      'Download in highest quality, import to CapCut/Premiere for final edit',
    ],
    bestFor: [
      'Photorealistic portrait/face close-ups',
      'Precise camera movements (orbits, dollies, zooms)',
      'Cinematic lighting scenarios',
      'Static or slow-motion scenes',
      'Character consistency with reference images',
    ],
    avoid: [
      'Complex multi-person scenes (stick to single subject)',
      'Very fast action sequences (can cause artifacts)',
      'Text/writing in the scene (AI struggles with text)',
      'Extremely long prompts (over 2000 chars)',
      'Requesting specific brand names or logos',
    ],
    proTips: [
      '💡 Chain Method: Generate 5s clips and use "Extend" to create longer seamless videos',
      '💡 Face Lock: Upload the SAME reference face image for every clip to maintain character identity across a series',
      '💡 Motion Sweet Spot: Set motion intensity to "Medium" — too high causes distortion, too low looks like a photo',
      '💡 Kling excels at: slow zooms, orbital shots, and dolly movements. Use these camera types for best results',
      '💡 Re-roll: Generate the same prompt 3-4 times — results vary and you can pick the best one',
      '💡 Master Mode uses 10x credits but produces significantly better skin texture and hair detail',
    ],
  },
  {
    id: 'seedance2',
    name: 'Seedance Pro 2',
    icon: '🌱',
    description: 'By ByteDance — Superior human motion and physics simulation, especially strong at dance, gestures, and natural body movement.',
    specs: [
      { label: 'Max Duration', value: 'Up to 8 seconds per clip' },
      { label: 'Resolution', value: 'Up to 1080p' },
      { label: 'Aspect Ratios', value: '16:9 · 9:16 · 1:1' },
      { label: 'Quality', value: 'Standard · High Quality mode' },
      { label: 'Motion Quality', value: 'Industry-leading human motion physics' },
      { label: 'Input Modes', value: 'Text-to-Video · Image-to-Video' },
      { label: 'Negative Prompt', value: 'Supported' },
      { label: 'Motion Focus', value: 'Dance · Gestures · Hair · Fabric · Fluid dynamics' },
      { label: 'Character Consistency', value: 'Strong with image-to-video reference' },
      { label: 'Best At', value: 'Natural body movement, realistic physics' },
    ],
    promptTips: [
      'Use ACTION VERBS prominently — Seedance excels at interpreting movement descriptions',
      'Write naturally instead of comma-separated tags — Seedance understands sentences better',
      'Describe motion step-by-step: "she slowly lifts her head, then turns to face the camera"',
      'Specify speed/tempo: "slowly", "gently", "gracefully", "with a quick snap"',
      'Emphasize physics-based elements: "hair flowing in wind", "fabric draping naturally"',
      'Seedance handles dance/rhythm content better than any competitor',
      'For hair physics: explicitly describe how hair moves — "platinum hair gently swaying"',
      'Keep subject and background clearly separated in your description',
      'Mention specific body parts for gesture control: "fingers trace along her jawline"',
      'Use "silent, no speech" instead of "mouth closed" — Seedance interprets this more naturally',
    ],
    stepByStep: [
      'Open Seedance Pro 2 → Click "Create Video"',
      'Choose "Text to Video" (or "Image to Video" with character reference)',
      'Paste the generated prompt in the text field',
      'Set resolution to 9:16 vertical format',
      'Choose duration: 5-8 seconds',
      'Enable "High Quality" rendering mode',
      'Add the negative prompt to reduce artifacts',
      'Click Generate — typically takes 2-5 minutes',
      'Preview result — Seedance usually nails movement on first try',
      'Download and import to your editing software',
    ],
    bestFor: [
      'Dance and rhythmic body movement',
      'Natural gestures (hair touching, turning, walking)',
      'Hair physics and fabric flow',
      'Subtle facial expressions',
      'Dynamic movement scenes',
      'Realistic body mechanics',
    ],
    avoid: [
      'Very static scenes (use Kling instead for still portrait shots)',
      'Complex backgrounds with lots of detail (can lose focus)',
      'Multiple characters interacting',
      'Specific hand gestures (hands are still challenging)',
      'Very long text prompts with many style modifiers',
    ],
    proTips: [
      '💡 Motion Magic: Seedance is THE best at hair-flip, body-sway, and walking content — lean into these',
      '💡 Dance Content: Describe the dance style, not specific moves: "gentle contemporary dance movements" works better than "does a pirouette"',
      '💡 Image-to-Video: For character consistency, use a clear front-facing portrait as the reference image',
      '💡 Fabric Focus: Mention fabric type for better physics: "silk slip dress flowing", "heavy leather jacket"',
      '💡 Seedance renders wind effects and atmospheric particles exceptionally well',
      '💡 For the cozy goth aesthetic: Seedance handles candle flicker, smoke wisps, and rain better than most',
    ],
  },
];

export const aiPlatforms = platformGuides.map(p => ({
  id: p.id,
  name: p.name,
  icon: p.icon,
  description: p.description,
  tips: p.promptTips.slice(0, 5),
}));

export const socialPlatforms = [
  { id: 'tiktok', name: 'TikTok', icon: '🎵', ratio: '9:16 vertical', duration: '5–15s per clip, up to 3min compiled' },
  { id: 'reels', name: 'IG Reels', icon: '📸', ratio: '9:16 vertical', duration: '5–90s, sweet spot 7–15s' },
  { id: 'stories', name: 'IG Stories', icon: '✨', ratio: '9:16 vertical', duration: '5–15s per story' },
];

// ─── Director Mode Options ──────────────────────────────

export const directorShotTypes: OptionItem[] = [
  { id: 'xcu', label: 'Extreme Close-Up', prompt: 'extreme close-up shot focusing on eyes and upper face', promptSeedance: 'extreme close-up of her face, filling the frame with just her eyes and nose', icon: '🔍', desc: 'Eyes, lips, detail — maximum intimacy' },
  { id: 'cu', label: 'Close-Up', prompt: 'close-up shot framing head and shoulders', promptSeedance: 'close-up framing showing her face and shoulders', icon: '👤', desc: 'Head & shoulders — emotion focus', trending: true },
  { id: 'mcu', label: 'Medium Close-Up', prompt: 'medium close-up shot from chest up', promptSeedance: 'medium close-up showing her from the chest upward', icon: '📐', desc: 'Chest up — most versatile for social', trending: true },
  { id: 'ms', label: 'Medium Shot', prompt: 'medium shot from waist up', promptSeedance: 'medium shot capturing her from the waist up', icon: '🧍', desc: 'Waist up — shows outfit + expression' },
  { id: 'mw', label: 'Medium Wide', prompt: 'medium wide shot from knees up', promptSeedance: 'medium wide shot showing her from the knees up', icon: '📏', desc: 'Knees up — outfit reveals' },
  { id: 'ws', label: 'Wide Shot', prompt: 'wide shot showing full body in environment', promptSeedance: 'wide shot with her full body visible within the surrounding environment', icon: '🏞️', desc: 'Full body in context — establishing mood' },
  { id: 'cowboy', label: 'Cowboy Shot', prompt: 'cowboy shot framed from mid-thigh up', promptSeedance: 'mid-thigh framing showing confident posture', icon: '🤠', desc: 'Mid-thigh up — powerful & confident' },
  { id: 'otsi', label: 'Over-The-Shoulder (Into Mirror)', prompt: 'over-the-shoulder shot looking at subject reflection in mirror', promptSeedance: 'shot from behind her shoulder looking into a mirror at her reflection', icon: '🪞', desc: 'Mirror reflection — voyeuristic feel' },
  { id: 'pov_selfie', label: 'POV Selfie Frame', prompt: 'first-person POV selfie camera angle, slightly above eye level', promptSeedance: 'POV selfie angle as if she is holding the camera slightly above, looking into it', icon: '🤳', desc: 'As if holding the phone — authentic', trending: true },
  { id: 'birds_eye', label: "Bird's Eye / Top-Down", prompt: 'top-down birds eye view looking straight down at the subject', promptSeedance: 'overhead top-down perspective looking directly down at her', icon: '🦅', desc: 'Looking down — artistic, bed/floor scenes' },
];

export const directorLenses: OptionItem[] = [
  { id: '16mm', label: '16mm Ultra Wide', prompt: 'shot on 16mm ultra-wide angle lens with dramatic perspective distortion', icon: '📷', desc: 'Dramatic distortion, environment emphasis' },
  { id: '24mm', label: '24mm Wide', prompt: 'shot on 24mm wide-angle lens showing expansive environment', icon: '📷', desc: 'Environmental storytelling, slight distortion' },
  { id: '35mm', label: '35mm Standard', prompt: 'shot on 35mm lens with natural perspective', icon: '📷', desc: 'Natural perspective, documentary feel', trending: true },
  { id: '50mm', label: '50mm Nifty Fifty', prompt: 'shot on 50mm lens with natural field of view matching human vision', icon: '📷', desc: 'Closest to human eye — authentic & clean', trending: true },
  { id: '85mm', label: '85mm Portrait', prompt: 'shot on 85mm portrait lens with beautiful subject separation and creamy background blur', icon: '📷', desc: 'Portrait king — gorgeous bokeh & compression', trending: true },
  { id: '135mm', label: '135mm Telephoto', prompt: 'shot on 135mm telephoto lens with heavy background compression and dreamy bokeh', icon: '📷', desc: 'Maximum compression, ultra-dreamy background' },
  { id: 'macro', label: 'Macro Lens', prompt: 'shot on macro lens with extreme detail on skin texture, jewelry, and fine details', icon: '🔬', desc: 'Extreme detail — jewelry, makeup, texture' },
  { id: 'anamorphic', label: 'Anamorphic Cinema', prompt: 'shot on anamorphic cinema lens with oval bokeh and horizontal lens flares', icon: '🎬', desc: 'Cinematic oval bokeh, horizontal flares', trending: true },
  { id: 'vintage_lens', label: 'Vintage Lens (Swirly Bokeh)', prompt: 'shot on vintage Helios lens with characteristic swirly bokeh and soft glow', icon: '✨', desc: 'Dreamy swirly bokeh, soft ethereal glow' },
  { id: 'tilt_shift', label: 'Tilt-Shift', prompt: 'shot with tilt-shift lens creating a narrow selective focus plane', icon: '🎯', desc: 'Selective focus — creative & editorial' },
];

export const directorCompositions: OptionItem[] = [
  { id: 'rot', label: 'Rule of Thirds', prompt: 'composed using rule of thirds with subject placed at the right-third intersection point', icon: '📐', desc: 'Subject offset — dynamic & engaging', trending: true },
  { id: 'centered', label: 'Centered / Symmetrical', prompt: 'centered symmetrical composition with the subject directly in the middle of frame', icon: '⚖️', desc: 'Power pose — confrontational & confident', trending: true },
  { id: 'golden', label: 'Golden Ratio', prompt: 'composed with golden ratio spiral guiding the eye to the subject', icon: '🌀', desc: 'Mathematical beauty — naturally pleasing' },
  { id: 'leading', label: 'Leading Lines', prompt: 'architectural leading lines in the environment drawing attention toward the subject', icon: '📏', desc: 'Environmental lines point to subject' },
  { id: 'frame_in_frame', label: 'Frame Within Frame', prompt: 'composed with a natural frame-within-a-frame using doorways, windows, or mirrors', icon: '🖼️', desc: 'Doorways, arches, windows as frames' },
  { id: 'negative_space', label: 'Negative Space', prompt: 'composed with dramatic negative space, subject occupying only a small portion of the frame', icon: '◻️', desc: 'Minimalist — emphasizes isolation/mood' },
  { id: 'diagonal', label: 'Dynamic Diagonal', prompt: 'composed along a strong diagonal line creating dynamic visual tension', icon: '📐', desc: 'Diagonal tension — energy & movement' },
  { id: 'foreground_depth', label: 'Foreground Framing', prompt: 'shot through a soft blurred foreground element creating depth and intimacy', icon: '🌿', desc: 'Shoot through objects — voyeuristic depth' },
];

export const directorColorGrades: OptionItem[] = [
  { id: 'cg_cool_desat', label: 'Cool Desaturated', prompt: 'color graded with cool desaturated tones, muted blues and grays', icon: '🧊', desc: 'Moody, editorial, dark fashion', trending: true },
  { id: 'cg_warm_vintage', label: 'Warm Vintage', prompt: 'warm vintage color grading with lifted blacks, amber highlights, and faded shadows', icon: '🌅', desc: 'Nostalgic, film-like warmth' },
  { id: 'cg_teal_orange', label: 'Teal & Orange', prompt: 'Hollywood teal and orange complementary color grading', icon: '🎬', desc: 'Hollywood blockbuster look', trending: true },
  { id: 'cg_bleach', label: 'Bleach Bypass', prompt: 'bleach bypass look with desaturated colors, high contrast, and silvery skin tones', icon: '🔲', desc: 'Gritty, high-contrast, dark cinema' },
  { id: 'cg_monochrome', label: 'Near-Monochrome', prompt: 'near-monochrome color grading with only hints of muted color remaining', icon: '⬛', desc: 'Almost B&W — dramatic & artistic' },
  { id: 'cg_neon_noir', label: 'Neon Noir', prompt: 'neon noir color grading with deep blacks and vivid neon accent colors in purple and pink', icon: '💜', desc: 'Dark with vivid neon pops — cyberpunk goth', trending: true },
  { id: 'cg_pastel_dark', label: 'Dark Pastel', prompt: 'dark pastel color grading with muted dusty rose, sage, and lavender tones against deep shadows', icon: '🌸', desc: 'Soft goth — dark but delicate' },
  { id: 'cg_cross_process', label: 'Cross-Processed', prompt: 'cross-processed film look with shifted colors, green-tinted shadows and magenta highlights', icon: '🎞️', desc: 'Experimental film look — edgy & retro' },
  { id: 'cg_golden_shadow', label: 'Golden Shadows', prompt: 'warm golden highlights with deep chocolate-brown shadows, rich and intimate', icon: '✨', desc: 'Warm intimacy — candlelit aesthetic' },
  { id: 'cg_natural', label: 'Natural / True Color', prompt: 'natural true-to-life color grading with balanced white balance and gentle contrast', icon: '🍃', desc: 'Clean & authentic — no heavy grading' },
];

export const directorPacings: OptionItem[] = [
  { id: 'pace_contemplative', label: 'Contemplative & Slow', prompt: 'contemplative slow pacing with lingering shots and minimal movement', icon: '🕊️', desc: 'Meditative, ASMR-like, hypnotic', trending: true },
  { id: 'pace_natural', label: 'Natural Rhythm', prompt: 'natural relaxed pacing mimicking real-life timing', icon: '🌊', desc: 'Authentic, casual, lifestyle' },
  { id: 'pace_building', label: 'Slow Build / Reveal', prompt: 'gradually building tension and anticipation leading to a reveal moment', icon: '📈', desc: 'Tension → payoff — great for transitions' },
  { id: 'pace_dynamic', label: 'Dynamic & Energetic', prompt: 'dynamic energetic pacing with purposeful movements', icon: '⚡', desc: 'Upbeat, confident, attention-grabbing' },
  { id: 'pace_dreamy', label: 'Dreamy / Floating', prompt: 'dreamy floating ethereal pacing as if time has slowed down', icon: '☁️', desc: 'Surreal, otherworldly, hypnotic', trending: true },
  { id: 'pace_dramatic', label: 'Dramatic Pause', prompt: 'dramatic pacing with intentional pauses and weighted stillness between movements', icon: '🎭', desc: 'Power move — stillness then action' },
];

export const directorTransitions: OptionItem[] = [
  { id: 'tr_cut_black', label: 'Cut to Black', prompt: 'ending with a cut to black', icon: '⬛' },
  { id: 'tr_fade', label: 'Slow Fade', prompt: 'ending with a slow dissolve fade', icon: '🌫️' },
  { id: 'tr_whip', label: 'Whip Pan', prompt: 'ending with a fast whip pan blur transition', icon: '💨' },
  { id: 'tr_zoom_in', label: 'Zoom Punch In', prompt: 'ending with a quick punch-in zoom', icon: '🔍' },
  { id: 'tr_match', label: 'Match Cut Setup', prompt: 'ending on a specific visual element for a match cut', icon: '🔗' },
  { id: 'tr_light_leak', label: 'Light Leak Flash', prompt: 'ending with a warm light leak flashing across frame', icon: '✨' },
  { id: 'tr_none', label: 'No Transition (Clean End)', prompt: '', icon: '⏹️' },
];

// ─── Director Style Presets ─────────────────────────────

export const directorPresets: DirectorPreset[] = [
  {
    id: 'dp_music_video',
    name: 'Music Video Director',
    icon: '🎤',
    description: 'Bold shots, dramatic lighting, high energy movement, dynamic camera',
    settings: {
      shotType: 'mcu',
      lens: '35mm',
      composition: 'centered',
      colorGrade: 'cg_neon_noir',
      pacing: 'pace_dynamic',
    },
    recommendedBoosters: ['b_cinematic', 'b_slowmo', 'b_hair_wind', 'b_anamorphic'],
  },
  {
    id: 'dp_fashion_film',
    name: 'Fashion Film Director',
    icon: '👗',
    description: 'Clean compositions, editorial angles, model movement, luxury feel',
    settings: {
      shotType: 'cowboy',
      lens: '85mm',
      composition: 'rot',
      colorGrade: 'cg_cool_desat',
      pacing: 'pace_natural',
    },
    recommendedBoosters: ['b_editorial', 'b_bokeh', 'b_smooth', 'b_sharp'],
  },
  {
    id: 'dp_indie_film',
    name: 'Indie Film Director',
    icon: '🎥',
    description: 'Natural light, handheld feel, intimate & raw, documentary-like',
    settings: {
      shotType: 'cu',
      lens: '35mm',
      composition: 'rot',
      colorGrade: 'cg_warm_vintage',
      pacing: 'pace_contemplative',
    },
    recommendedBoosters: ['b_35mm', 'b_photorealistic', 'b_particles', 'b_desaturated'],
  },
  {
    id: 'dp_dark_cinema',
    name: 'Dark Cinema Director',
    icon: '🖤',
    description: 'Deep shadows, tension, slow reveals, horror/gothic atmosphere',
    settings: {
      shotType: 'xcu',
      lens: '50mm',
      composition: 'negative_space',
      colorGrade: 'cg_bleach',
      pacing: 'pace_building',
    },
    recommendedBoosters: ['b_cinematic', 'b_high_contrast', 'b_smoke', 'b_slowmo'],
  },
  {
    id: 'dp_aesthetic',
    name: 'Aesthetic Content Creator',
    icon: '✨',
    description: 'Dreamy, soft, atmospheric, scroll-stopping social content',
    settings: {
      shotType: 'pov_selfie',
      lens: '50mm',
      composition: 'centered',
      colorGrade: 'cg_pastel_dark',
      pacing: 'pace_dreamy',
    },
    recommendedBoosters: ['b_bokeh', 'b_smooth', 'b_main_character', 'b_hair_wind'],
  },
  {
    id: 'dp_editorial_portrait',
    name: 'Editorial Portrait Director',
    icon: '📸',
    description: 'Magazine-quality portraits, tight framing, intentional composition',
    settings: {
      shotType: 'cu',
      lens: '85mm',
      composition: 'golden',
      colorGrade: 'cg_natural',
      pacing: 'pace_dramatic',
    },
    recommendedBoosters: ['b_editorial', 'b_sharp', 'b_photorealistic', 'b_4k'],
  },
];

// ─── Video Concepts ─────────────────────────────────────

export const concepts: OptionItem[] = [
  { id: 'selfie_pov', label: 'Selfie / POV', prompt: 'intimate selfie-style POV close-up video', icon: '🤳', trending: true },
  { id: 'grwm', label: 'GRWM Aesthetic', prompt: 'aesthetic getting-ready montage moment', icon: '💄', trending: true },
  { id: 'outfit_check', label: 'Outfit Check / Reveal', prompt: 'full-body outfit showcase and reveal moment', icon: '🖤', trending: true },
  { id: 'cozy_vibes', label: 'Cozy Vibes', prompt: 'cozy intimate lifestyle moment', icon: '🕯️', trending: true },
  { id: 'walking_motion', label: 'Walking / Street', prompt: 'walking confidently in motion', icon: '🚶‍♀️' },
  { id: 'mirror_content', label: 'Mirror Shot', prompt: 'mirror reflection content', icon: '🪞', trending: true },
  { id: 'model_pose', label: 'Alt Model Poses', prompt: 'alternative model editorial posing', icon: '📷' },
  { id: 'dark_romantic', label: 'Dark Romance', prompt: 'dark romantic cinematic scene', icon: '🥀', trending: true },
  { id: 'ritual_moment', label: 'Coffee / Tea Ritual', prompt: 'aesthetic beverage ritual close-up moment', icon: '☕' },
  { id: 'window_mood', label: 'Window Gazing', prompt: 'contemplative moment gazing out a window', icon: '🌧️' },
  { id: 'night_city', label: 'City Night Aesthetic', prompt: 'urban nighttime aesthetic scene', icon: '🌃', trending: true },
  { id: 'nature_witch', label: 'Nature / Forest Witch', prompt: 'mystical nature scene with witchy energy', icon: '🌿' },
  { id: 'bed_aesthetic', label: 'Bed / Morning Aesthetic', prompt: 'aesthetic morning in bed waking-up moment', icon: '🛏️' },
  { id: 'car_content', label: 'Car Content', prompt: 'sitting in car interior aesthetic shot', icon: '🚗' },
  { id: 'thirst_trap', label: 'Soft Thirst Trap', prompt: 'subtly alluring confident model moment', icon: '🔥', trending: true },
  { id: 'transition', label: 'Before/After Transition', prompt: 'dramatic transformation reveal', icon: '⚡' },
  { id: 'reading_mood', label: 'Dark Academia Reading', prompt: 'reading or studying in dark academia setting', icon: '📚' },
  { id: 'vinyl_music', label: 'Music / Vinyl Moment', prompt: 'aesthetic moment listening to music with vinyl or headphones', icon: '🎧' },
  { id: 'slow_motion_moment', label: 'Slow Motion Beauty', prompt: 'slow motion beauty shot capturing micro-movements', icon: '🎞️', trending: true },
  { id: 'golden_hour', label: 'Golden Hour Portrait', prompt: 'golden hour magic hour portrait with warm backlighting', icon: '🌅' },
];

// ─── Character Options ──────────────────────────────────

export const hairStyles: OptionItem[] = [
  { id: 'long_roots', label: 'Long with Dark Roots', prompt: 'long platinum blonde hair with dark roots' },
  { id: 'wolf_cut', label: 'Wolf Cut', prompt: 'platinum blonde wolf cut hairstyle with choppy layers', trending: true },
  { id: 'messy_waves', label: 'Messy Waves', prompt: 'messy wavy platinum blonde hair', trending: true },
  { id: 'space_buns', label: 'Space Buns', prompt: 'platinum blonde hair styled in messy space buns' },
  { id: 'curtain_bangs', label: 'Curtain Bangs', prompt: 'platinum blonde hair with soft curtain bangs' },
  { id: 'messy_bun', label: 'Messy High Bun', prompt: 'platinum blonde hair in a messy high bun with loose strands' },
  { id: 'straight_blunt', label: 'Straight Blunt Cut', prompt: 'sleek straight platinum blonde hair with blunt ends' },
  { id: 'braids', label: 'Loose Braids', prompt: 'platinum blonde hair in loose messy braids' },
  { id: 'half_up', label: 'Half Up Half Down', prompt: 'platinum blonde hair half up half down with face-framing pieces' },
  { id: 'split_dye', label: 'Split Dye (Black Under)', prompt: 'platinum blonde and black split-dye hair', trending: true },
  { id: 'wet_look', label: 'Wet / Slicked Back', prompt: 'slicked back wet-look platinum blonde hair' },
  { id: 'pixie', label: 'Platinum Pixie', prompt: 'short platinum blonde pixie cut' },
  { id: 'low_pony', label: 'Low Ponytail', prompt: 'platinum blonde hair in a sleek low ponytail' },
  { id: 'shag', label: '70s Shag', prompt: 'platinum blonde 70s-inspired shag haircut with bangs', trending: true },
];

export const makeupStyles: OptionItem[] = [
  { id: 'smoky_dark', label: 'Smoky Black + Dark Lip', prompt: 'heavy smoky black eyeshadow with dark burgundy matte lipstick' },
  { id: 'soft_grunge', label: 'Soft Grunge', prompt: 'smudged black eyeliner with soft grunge makeup and nude lip', trending: true },
  { id: 'gothic_glam', label: 'Gothic Glam', prompt: 'full gothic glamour makeup with bold dark brows and black lips' },
  { id: 'egirl', label: 'E-Girl Style', prompt: 'e-girl style makeup with faux blush, small hearts, and dark liner', trending: true },
  { id: 'minimal_bold_lip', label: 'Minimal + Bold Dark Lip', prompt: 'minimal eye makeup with a bold dark vampy lip' },
  { id: 'dramatic_wing', label: 'Dramatic Wing + Nude Lip', prompt: 'sharp dramatic black winged eyeliner with nude glossy lip' },
  { id: 'ethereal_pale', label: 'Ethereal Pale', prompt: 'ethereal pale skin makeup with subtle dark accents and dewy finish' },
  { id: 'siren_eyes', label: 'Siren Eyes', prompt: 'dark siren eyes makeup with elongated smudged liner and lashes', trending: true },
  { id: 'no_makeup', label: 'No-Makeup Makeup', prompt: 'natural no-makeup makeup look with clear glowing skin' },
  { id: 'graphic_liner', label: 'Graphic Liner', prompt: 'graphic black eyeliner designs with artistic eye makeup' },
  { id: 'dark_fairy', label: 'Dark Fairy / Fae', prompt: 'dark fairy-inspired makeup with glitter accents and wispy lashes' },
  { id: 'coquette_goth', label: 'Coquette Goth', prompt: 'coquette-goth hybrid makeup with rosy cheeks and dark doe eyes', trending: true },
];

export const outfits: OptionItem[] = [
  { id: 'oversized_hoodie', label: 'Oversized Black Hoodie', prompt: 'wearing an oversized black hoodie' },
  { id: 'lace_corset', label: 'Black Lace Corset Top', prompt: 'wearing a black lace corset top', trending: true },
  { id: 'fishnet_tank', label: 'Fishnet over Tank', prompt: 'wearing a fishnet top layered over a black tank top' },
  { id: 'band_tee', label: 'Vintage Band Tee (Cropped)', prompt: 'wearing a cropped vintage band t-shirt' },
  { id: 'slip_dress', label: 'Black Slip Dress', prompt: 'wearing a black silk slip dress', trending: true },
  { id: 'leather_mesh', label: 'Leather Jacket + Mesh', prompt: 'wearing a black leather jacket over a mesh top' },
  { id: 'cozy_knit', label: 'Dark Cozy Knit Sweater', prompt: 'wearing an oversized dark knit sweater that falls off one shoulder' },
  { id: 'platform_skirt', label: 'Platforms + Mini Skirt', prompt: 'wearing a black mini skirt with platform boots' },
  { id: 'gothic_lolita', label: 'Gothic Lolita', prompt: 'wearing a gothic lolita-inspired dress with lace details' },
  { id: 'joggers_crop', label: 'Joggers + Crop Top', prompt: 'wearing black joggers and a fitted crop top' },
  { id: 'velvet_dress', label: 'Velvet Mini Dress', prompt: 'wearing a dark velvet mini dress' },
  { id: 'corset_jeans', label: 'Corset + Low Rise Jeans', prompt: 'wearing a black corset with low-rise distressed jeans', trending: true },
  { id: 'sheer_blouse', label: 'Sheer Black Blouse', prompt: 'wearing a sheer black blouse with a dark bralette underneath' },
  { id: 'bodysuit', label: 'Black Bodysuit', prompt: 'wearing a fitted black bodysuit' },
  { id: 'oversized_blazer', label: 'Oversized Blazer (No Shirt)', prompt: 'wearing an oversized black blazer worn open casually' },
  { id: 'hoodie_thigh_highs', label: 'Hoodie + Thigh Highs', prompt: 'wearing an oversized hoodie with black thigh-high socks', trending: true },
];

export const accessories: OptionItem[] = [
  { id: 'choker', label: 'Choker Necklace', prompt: 'a black choker necklace' },
  { id: 'silver_rings', label: 'Silver Rings (Stacked)', prompt: 'multiple stacked silver rings' },
  { id: 'chain_layers', label: 'Layered Chains', prompt: 'layered silver chain necklaces' },
  { id: 'ear_piercings', label: 'Multiple Ear Piercings', prompt: 'multiple ear piercings with silver studs and hoops' },
  { id: 'dark_nails', label: 'Dark Nail Polish', prompt: 'dark black nail polish' },
  { id: 'cross_pendant', label: 'Cross Pendant', prompt: 'a silver cross pendant necklace' },
  { id: 'round_shades', label: 'Round Dark Sunglasses', prompt: 'round dark sunglasses' },
  { id: 'beanie', label: 'Black Beanie', prompt: 'a black beanie' },
  { id: 'arm_warmers', label: 'Arm Warmers', prompt: 'black knit arm warmers' },
  { id: 'fingerless', label: 'Fingerless Gloves', prompt: 'black fingerless gloves' },
  { id: 'belt_chain', label: 'Belt Chain', prompt: 'a silver chain belt' },
  { id: 'nose_ring', label: 'Nose Ring', prompt: 'a small silver nose ring' },
  { id: 'lip_ring', label: 'Lip Ring', prompt: 'a small lip ring piercing' },
  { id: 'headphones', label: 'Over-ear Headphones', prompt: 'black over-ear headphones around neck' },
  { id: 'rosary', label: 'Rosary Necklace', prompt: 'a dark rosary bead necklace' },
  { id: 'tattoos', label: 'Visible Tattoos', prompt: 'visible dark artistic tattoos on arms' },
];

export const actions: OptionItem[] = [
  { id: 'look_up', label: 'Slowly Looking Up at Camera', prompt: 'slowly looking up at the camera with a mysterious slight smile, no talking', promptSeedance: 'she slowly lifts her gaze upward to meet the camera, a faint mysterious smile forming, completely silent', icon: '👁️', trending: true },
  { id: 'hair_touch', label: 'Running Fingers Through Hair', prompt: 'gently running fingers through her hair while gazing at camera, mouth closed', promptSeedance: 'her fingers slide slowly through her platinum blonde hair, eyes locked on camera, mouth softly closed', icon: '💇' },
  { id: 'sipping', label: 'Sipping from a Mug', prompt: 'slowly lifting a dark mug and taking a gentle sip, eyes looking over the rim', icon: '☕' },
  { id: 'mirror_adjust', label: 'Adjusting in Mirror', prompt: 'adjusting her outfit while looking at herself in a mirror, subtle confident expression', icon: '🪞' },
  { id: 'walking_toward', label: 'Walking Toward Camera', prompt: 'walking confidently toward the camera with subtle hair movement, not speaking', promptSeedance: 'she strides confidently forward toward the camera, each step deliberate, hair bouncing gently with movement, silent and powerful', icon: '🚶', trending: true },
  { id: 'window_gaze', label: 'Gazing Out Window', prompt: 'sitting and gazing contemplatively out a window, soft expression, no talking', icon: '🌧️' },
  { id: 'candle_light', label: 'Lighting a Candle', prompt: 'slowly lighting a candle with a match, watching the flame, intimate moment', promptSeedance: 'she strikes a match and slowly brings the flame to a candle wick, watching it catch fire, the warm glow illuminating her face', icon: '🕯️' },
  { id: 'phone_smile', label: 'Phone Smile (Subtle)', prompt: 'looking at phone screen and giving a subtle amused smile, cozy and relaxed', icon: '📱' },
  { id: 'lipstick_apply', label: 'Applying Dark Lipstick', prompt: 'carefully applying dark lipstick while looking in a small mirror', icon: '💄' },
  { id: 'head_turn', label: 'Slow Head Turn to Camera', prompt: 'slowly turning head toward the camera with an intense captivating gaze, not talking', promptSeedance: 'she slowly rotates her head from profile to face the camera directly, gaze intensifying as she completes the turn, silent and magnetic', icon: '😏', trending: true },
  { id: 'necklace_play', label: 'Playing with Necklace', prompt: 'gently touching and playing with her necklace while looking at camera, soft expression', icon: '📿' },
  { id: 'lean_wall', label: 'Leaning Against Wall', prompt: 'leaning against a textured wall with one knee up, looking confidently at camera', icon: '🧱' },
  { id: 'stretch_wake', label: 'Stretching / Waking Up', prompt: 'slowly stretching and waking up in bed, eyes gently opening, natural morning light', promptSeedance: 'she slowly stretches her arms above her head while lying in bed, eyes fluttering open gradually, body arching naturally', icon: '🌅' },
  { id: 'subtle_dance', label: 'Subtle Body Sway / Dance', prompt: 'gently swaying and moving body to unheard music, eyes closed, feeling the rhythm', promptSeedance: 'her body sways gently side to side as if lost in music, shoulders rolling softly, head tilting with the invisible beat, eyes peacefully closed', icon: '💃', trending: true },
  { id: 'hair_flip', label: 'Hair Flip', prompt: 'doing a slow dramatic hair flip, platinum blonde hair catching the light', promptSeedance: 'she tosses her head to one side in a dramatic hair flip, platinum blonde strands cascading through the air in slow motion, catching every ray of light', icon: '💫' },
  { id: 'smoke_breath', label: 'Visible Breath / Mist', prompt: 'exhaling visible breath in cold air, mysterious atmospheric mood', icon: '🌬️' },
  { id: 'book_reading', label: 'Reading a Book', prompt: 'reading a vintage book, slowly looking up from the pages at camera', icon: '📖' },
  { id: 'jewelry_on', label: 'Putting On Jewelry', prompt: 'carefully clasping a choker necklace around her neck, looking in mirror', icon: '💍' },
  { id: 'sitting_floor', label: 'Sitting on Floor', prompt: 'sitting cross-legged on the floor surrounded by candles, looking up peacefully', icon: '🧘' },
  { id: 'chin_rest', label: 'Chin on Hand (Bored Cute)', prompt: 'resting chin on hand with a cute slightly bored expression, blinking slowly', icon: '😴' },
  { id: 'eye_contact_break', label: 'Eye Contact Then Look Away', prompt: 'making direct eye contact with camera then shyly looking away with a slight smile', promptSeedance: 'she stares directly into the camera with confidence, then her gaze softens and drifts away shyly, a subtle smile curling at the corner of her lips', icon: '🫣', trending: true },
  { id: 'record_spin', label: 'Watching Vinyl Spin', prompt: 'watching a vinyl record spin on a turntable, gently nodding to the rhythm', icon: '🎵' },
];

export const locations: OptionItem[] = [
  { id: 'cozy_bedroom', label: 'Cozy Dark Bedroom', prompt: 'in a cozy dimly-lit bedroom decorated with fairy lights, dark tapestries, and candles', trending: true },
  { id: 'gothic_cafe', label: 'Gothic Café', prompt: 'in a moody gothic-style café with dark wood, vintage furniture, and warm amber lighting' },
  { id: 'city_night', label: 'City Street at Night', prompt: 'on an urban city street at night with neon signs reflecting on wet pavement', trending: true },
  { id: 'forest', label: 'Misty Forest', prompt: 'in a misty dark forest with tall trees and soft filtered light through branches' },
  { id: 'bathroom_mirror', label: 'Aesthetic Bathroom', prompt: 'in a dimly-lit aesthetic bathroom with warm vanity lighting and a large mirror' },
  { id: 'car_interior', label: 'Car Interior', prompt: 'sitting in a car interior with soft dashboard glow and rainy windows' },
  { id: 'rooftop', label: 'City Rooftop', prompt: 'on a city rooftop at golden hour with the skyline in the soft background' },
  { id: 'beach_dark', label: 'Moody Beach', prompt: 'on a dark moody beach at dusk with crashing waves and overcast sky' },
  { id: 'vintage_shop', label: 'Vintage / Thrift Shop', prompt: 'in a cluttered vintage thrift shop surrounded by racks of clothes and warm lighting' },
  { id: 'library', label: 'Dark Library', prompt: 'in a dark wood library with tall bookshelves and warm reading lamps' },
  { id: 'studio', label: 'Dark Studio', prompt: 'in a dark photography studio with dramatic directional lighting' },
  { id: 'rain_window', label: 'Window with Rain', prompt: 'by a large window with rain streaming down the glass, grey ambient light' },
  { id: 'bathtub', label: 'Aesthetic Bathtub', prompt: 'in an aesthetic vintage bathtub surrounded by candles and dried flowers' },
  { id: 'balcony_night', label: 'Night Balcony', prompt: 'on a balcony at night with city lights twinkling in the bokeh background' },
  { id: 'record_room', label: 'Vinyl / Music Room', prompt: 'in a cozy room with vinyl records on shelves, warm lamp light, and vintage posters' },
  { id: 'greenhouse', label: 'Dark Greenhouse', prompt: 'in a dark lush greenhouse with overgrown plants and filtered green light' },
  { id: 'subway', label: 'Empty Subway', prompt: 'in an empty subway car with harsh fluorescent lighting and reflections in windows' },
  { id: 'hotel_room', label: 'Moody Hotel Room', prompt: 'in a dimly-lit boutique hotel room with velvet furniture and warm bedside lamps' },
];

export const cameraMovements: OptionItem[] = [
  { id: 'slow_zoom', label: 'Slow Zoom In', prompt: 'camera slowly zooms in on the subject', trending: true },
  { id: 'dolly_push', label: 'Dolly Push Forward', prompt: 'smooth dolly push forward toward the subject' },
  { id: 'static_close', label: 'Static Close-Up', prompt: 'static close-up shot, no camera movement' },
  { id: 'slow_pan', label: 'Slow Pan Left/Right', prompt: 'camera slowly pans horizontally across the scene' },
  { id: 'orbit', label: 'Orbiting Shot', prompt: 'camera slowly orbits around the subject in a circle', trending: true },
  { id: 'tilt_up', label: 'Tilt Up (Feet to Face)', prompt: 'camera tilts up slowly from feet to face' },
  { id: 'tilt_down', label: 'Tilt Down (Face to Feet)', prompt: 'camera tilts down from face to full body' },
  { id: 'handheld', label: 'Handheld / Selfie Cam', prompt: 'handheld selfie-style camera with natural subtle movement', trending: true },
  { id: 'pull_back', label: 'Slow Pull Back / Reveal', prompt: 'camera slowly pulls back to reveal the full scene' },
  { id: 'rack_focus', label: 'Rack Focus (BG to Subject)', prompt: 'rack focus transitioning from blurred background to sharp subject' },
  { id: 'low_angle', label: 'Low Angle Looking Up', prompt: 'low angle shot looking up at the subject' },
  { id: 'high_angle', label: 'High Angle Looking Down', prompt: 'high angle shot looking down at the subject' },
  { id: 'dutch_angle', label: 'Dutch Angle / Tilted', prompt: 'slight dutch angle tilted framing for dramatic tension' },
  { id: 'tracking', label: 'Side Tracking Shot', prompt: 'camera tracks alongside the subject as they move laterally' },
  { id: 'crane_up', label: 'Crane / Jib Up', prompt: 'camera cranes upward revealing the scene from low to high', desc: 'Dramatic vertical reveal' },
  { id: 'steadicam_follow', label: 'Steadicam Follow', prompt: 'smooth steadicam following the subject from behind as they walk', desc: 'Cinematic follow shot' },
];

export const lightingOptions: OptionItem[] = [
  { id: 'golden_hour', label: 'Golden Hour', prompt: 'warm golden hour sunlight with soft long shadows', trending: true },
  { id: 'neon', label: 'Neon Glow', prompt: 'colorful neon light glow in purple, pink, and blue tones', trending: true },
  { id: 'candlelight', label: 'Candlelight', prompt: 'warm flickering candlelight creating dancing shadows' },
  { id: 'overcast', label: 'Soft Overcast', prompt: 'soft diffused overcast daylight, even and flattering' },
  { id: 'ring_light', label: 'Ring Light', prompt: 'front-facing ring light with catchlights in eyes' },
  { id: 'fairy_lights', label: 'Fairy Lights Bokeh', prompt: 'warm fairy lights creating soft bokeh in the background', trending: true },
  { id: 'moonlight', label: 'Moonlight', prompt: 'cool blue moonlight casting ethereal silver shadows' },
  { id: 'window_light', label: 'Natural Window Light', prompt: 'soft natural light from a window, one side illuminated with gentle falloff' },
  { id: 'dramatic_side', label: 'Dramatic Side Light', prompt: 'dramatic chiaroscuro side lighting with deep shadows and high contrast' },
  { id: 'backlit', label: 'Backlit / Silhouette', prompt: 'backlit with a soft halo glow around the subject edges, rim lighting' },
  { id: 'warm_lamp', label: 'Warm Lamp Glow', prompt: 'warm amber lamp light in an otherwise dark room' },
  { id: 'blue_hour', label: 'Blue Hour', prompt: 'cool blue hour twilight with subtle remaining warmth on the horizon' },
  { id: 'flash_direct', label: 'Direct Flash (Y2K)', prompt: 'harsh direct flash photography look with blown-out highlights and hard shadows' },
  { id: 'rgb_led', label: 'RGB LED Strips', prompt: 'colored RGB LED strip lighting in purple and magenta tones' },
  { id: 'practical_light', label: 'Practical Lights Only', prompt: 'lit entirely by practical light sources in the scene — lamps, screens, candles', desc: 'Realistic, immersive' },
  { id: 'rembrandt', label: 'Rembrandt Lighting', prompt: 'classic Rembrandt lighting with a triangle of light on the shadowed cheek', desc: 'Painterly, dramatic portrait light' },
];

export const moods: OptionItem[] = [
  { id: 'dreamy', label: 'Dreamy', prompt: 'dreamy ethereal atmosphere', icon: '💭' },
  { id: 'mysterious', label: 'Mysterious', prompt: 'mysterious dark atmosphere', icon: '🌑', trending: true },
  { id: 'intimate', label: 'Intimate & Soft', prompt: 'intimate soft atmosphere', icon: '🤍' },
  { id: 'melancholic', label: 'Melancholic', prompt: 'melancholic wistful atmosphere', icon: '🥀' },
  { id: 'confident', label: 'Confident / Boss', prompt: 'confident powerful atmosphere', icon: '👑', trending: true },
  { id: 'playful', label: 'Playful', prompt: 'playful flirtatious atmosphere', icon: '😏' },
  { id: 'ethereal', label: 'Ethereal', prompt: 'ethereal otherworldly atmosphere', icon: '✨' },
  { id: 'dark_sensual', label: 'Dark & Sensual', prompt: 'dark sensual alluring atmosphere', icon: '🖤', trending: true },
  { id: 'cozy_warm', label: 'Cozy & Warm', prompt: 'cozy warm inviting atmosphere', icon: '🕯️' },
  { id: 'rebellious', label: 'Rebellious', prompt: 'rebellious edgy punk atmosphere', icon: '⛓️' },
  { id: 'romantic', label: 'Dark Romantic', prompt: 'dark romantic gothic atmosphere', icon: '🥀' },
  { id: 'serene', label: 'Serene / Zen', prompt: 'serene calm meditative atmosphere', icon: '🌸' },
  { id: 'nostalgic', label: 'Nostalgic', prompt: 'nostalgic vintage-feeling atmosphere', icon: '📼' },
  { id: 'cinematic_tension', label: 'Cinematic Tension', prompt: 'cinematic tension-filled dramatic atmosphere', icon: '🎬' },
  { id: 'haunting', label: 'Haunting Beauty', prompt: 'hauntingly beautiful, eerie yet captivating atmosphere', icon: '👻', trending: true },
  { id: 'powerful', label: 'Powerful & Fierce', prompt: 'powerful fierce dominant energy', icon: '🔥' },
];

// ─── Boosters ───────────────────────────────────────────

export const boosters: BoosterItem[] = [
  // Quality
  { id: 'b_4k', label: '4K Ultra HD', prompt: '4K ultra HD resolution', category: 'quality' },
  { id: 'b_photorealistic', label: 'Photorealistic', prompt: 'photorealistic, hyperrealistic', category: 'quality' },
  { id: 'b_raw', label: 'RAW Photo Quality', prompt: 'RAW photo quality, unprocessed natural look', category: 'quality' },
  { id: 'b_masterpiece', label: 'Masterpiece Quality', prompt: 'masterpiece, best quality, highly detailed', category: 'quality' },
  { id: 'b_sharp', label: 'Ultra Sharp Detail', prompt: 'ultra sharp focus, intricate details', category: 'quality' },

  // Style
  { id: 'b_cinematic', label: 'Cinematic Film Look', prompt: 'cinematic film look, movie quality color grading', category: 'style', trending: true },
  { id: 'b_35mm', label: '35mm Film Grain', prompt: 'shot on 35mm film with natural film grain and subtle halation', category: 'style', trending: true },
  { id: 'b_anamorphic', label: 'Anamorphic Lens', prompt: 'anamorphic lens with horizontal lens flares and oval bokeh', category: 'style' },
  { id: 'b_bokeh', label: 'Shallow DOF / Bokeh', prompt: 'shallow depth of field with creamy bokeh background', category: 'style', trending: true },
  { id: 'b_editorial', label: 'Fashion Editorial', prompt: 'fashion editorial photography style, magazine cover quality', category: 'style' },
  { id: 'b_teal_orange', label: 'Teal & Orange Grade', prompt: 'teal and orange color grading', category: 'style' },
  { id: 'b_desaturated', label: 'Desaturated Dark Tones', prompt: 'slightly desaturated dark moody color tones', category: 'style' },
  { id: 'b_high_contrast', label: 'High Contrast', prompt: 'high contrast dramatic shadows', category: 'style' },
  { id: 'b_vintage_filter', label: 'Vintage VHS / Retro', prompt: 'vintage retro VHS aesthetic with soft edges and scan lines', category: 'style' },
  { id: 'b_film_noir', label: 'Film Noir Shadows', prompt: 'film noir inspired with dramatic shadows and venetian blind light patterns', category: 'style' },

  // Motion
  { id: 'b_slowmo', label: 'Slow Motion', prompt: 'slow motion movement, 120fps cinematic feel', category: 'motion', trending: true },
  { id: 'b_smooth', label: 'Buttery Smooth Motion', prompt: 'buttery smooth natural motion', category: 'motion' },
  { id: 'b_hair_wind', label: 'Wind in Hair', prompt: 'gentle wind softly flowing through hair', category: 'motion', trending: true },
  { id: 'b_fabric_flow', label: 'Flowing Fabric', prompt: 'fabric flowing and draping naturally with movement', category: 'motion' },
  { id: 'b_particles', label: 'Floating Particles', prompt: 'atmospheric floating dust particles caught in light beams', category: 'motion' },
  { id: 'b_smoke', label: 'Atmospheric Smoke/Haze', prompt: 'subtle atmospheric smoke or haze drifting through the air', category: 'motion' },
  { id: 'b_rain', label: 'Falling Rain', prompt: 'gentle rain falling in the scene, raindrops visible', category: 'motion' },
  { id: 'b_candle_flicker', label: 'Candle Flicker', prompt: 'candlelight flickering and dancing, casting moving shadows', category: 'motion' },
  { id: 'b_breath_visible', label: 'Visible Breath', prompt: 'visible breath vapor in cold air', category: 'motion' },

  // Trending Aesthetic 2025-2026
  { id: 'b_soft_villain', label: 'Soft Villain Era ✨', prompt: 'soft villain aesthetic, powerful feminine energy, dark elegance', category: 'aesthetic', trending: true },
  { id: 'b_dark_romance', label: 'Dark Romance Core 🥀', prompt: 'dark romance aesthetic, gothic love story feeling', category: 'aesthetic', trending: true },
  { id: 'b_coquette_goth', label: 'Coquette Goth 🎀', prompt: 'coquette goth aesthetic, dark femininity with delicate details', category: 'aesthetic', trending: true },
  { id: 'b_grunge_fairy', label: 'Grunge Fairy 🧚', prompt: 'grunge fairy aesthetic, ethereal meets raw edgy energy', category: 'aesthetic', trending: true },
  { id: 'b_witch_core', label: 'Witch Core 🌙', prompt: 'witchcore aesthetic, mystical dark magical energy', category: 'aesthetic' },
  { id: 'b_dark_academia', label: 'Dark Academia 📖', prompt: 'dark academia aesthetic, scholarly dark romantic intellectual', category: 'aesthetic' },
  { id: 'b_main_character', label: 'Main Character Energy 👑', prompt: 'main character energy, cinematic protagonist framing', category: 'aesthetic', trending: true },
  { id: 'b_it_girl', label: 'Alt It Girl 🖤', prompt: 'alternative it-girl energy, effortlessly cool and magnetic', category: 'aesthetic', trending: true },
  { id: 'b_celestial', label: 'Celestial Witch 🌟', prompt: 'celestial witch aesthetic, cosmic dark feminine mysticism', category: 'aesthetic' },
  { id: 'b_gothic_romance', label: 'Gothic Romance 🏚️', prompt: 'gothic romance aesthetic, Brontë sisters energy, windswept dark beauty', category: 'aesthetic' },
  { id: 'b_liminal', label: 'Liminal Aesthetic 🚪', prompt: 'liminal space aesthetic, between worlds, transitional and eerie beauty', category: 'aesthetic' },

  // Director boosters
  { id: 'b_cinema_ratio', label: 'Cinematic Bars (2.39:1 feel)', prompt: 'cinematic widescreen 2.39:1 aspect ratio feeling with letterbox bars', category: 'director' },
  { id: 'b_film_emulation', label: 'Kodak Portra 400 Emulation', prompt: 'shot on Kodak Portra 400 film stock, soft pastel skin tones with gentle grain', category: 'director', trending: true },
  { id: 'b_pro_lighting', label: 'Professional 3-Point Lighting', prompt: 'professional three-point lighting setup with key, fill, and back light', category: 'director' },
  { id: 'b_lens_flare', label: 'Subtle Lens Flare', prompt: 'subtle natural lens flare from a light source in frame', category: 'director' },
  { id: 'b_film_halation', label: 'Film Halation Glow', prompt: 'film halation glow around bright areas, warm blooming highlights', category: 'director' },
  { id: 'b_chromatic', label: 'Chromatic Aberration', prompt: 'subtle chromatic aberration on edges, adding a raw analog feel', category: 'director' },
  { id: 'b_vignette', label: 'Dark Vignette', prompt: 'dark vignette framing drawing attention to the center of frame', category: 'director' },
];

// ─── Templates ──────────────────────────────────────────

export const templates: TemplatePreset[] = [
  {
    id: 'cozy_morning',
    name: 'Cozy Morning Ritual',
    icon: '🕯️',
    description: 'Waking up cozy, warm lighting, intimate morning moment',
    scene: {
      ...defaultScene,
      concept: 'bed_aesthetic',
      hair: 'messy_waves',
      makeup: 'no_makeup',
      outfit: 'oversized_hoodie',
      accessories: ['silver_rings', 'dark_nails'],
      action: 'stretch_wake',
      location: 'cozy_bedroom',
      camera: 'slow_zoom',
      lighting: 'window_light',
      mood: 'cozy_warm',
    },
    boosters: ['b_cinematic', 'b_bokeh', 'b_smooth', 'b_4k'],
  },
  {
    id: 'city_siren',
    name: 'City Night Siren',
    icon: '🌃',
    description: 'Confident walk through neon-lit city streets at night',
    scene: {
      ...defaultScene,
      concept: 'night_city',
      hair: 'straight_blunt',
      makeup: 'siren_eyes',
      outfit: 'leather_mesh',
      accessories: ['choker', 'chain_layers', 'dark_nails'],
      action: 'walking_toward',
      location: 'city_night',
      camera: 'tracking',
      lighting: 'neon',
      mood: 'confident',
    },
    boosters: ['b_cinematic', 'b_slowmo', 'b_soft_villain', 'b_4k', 'b_hair_wind'],
  },
  {
    id: 'mirror_check',
    name: 'Mirror Outfit Check',
    icon: '🪞',
    description: 'Checking outfit in mirror, adjusting details, confident',
    scene: {
      ...defaultScene,
      concept: 'mirror_content',
      hair: 'curtain_bangs',
      makeup: 'soft_grunge',
      outfit: 'corset_jeans',
      accessories: ['choker', 'silver_rings', 'nose_ring'],
      action: 'mirror_adjust',
      location: 'bathroom_mirror',
      camera: 'static_close',
      lighting: 'ring_light',
      mood: 'confident',
    },
    boosters: ['b_photorealistic', 'b_sharp', 'b_it_girl', 'b_4k'],
  },
  {
    id: 'dark_romance',
    name: 'Dark Romance Candles',
    icon: '🥀',
    description: 'Moody candlelit scene with dark romantic energy',
    directorMode: true,
    scene: {
      ...defaultScene,
      concept: 'dark_romantic',
      hair: 'long_roots',
      makeup: 'smoky_dark',
      outfit: 'slip_dress',
      accessories: ['cross_pendant', 'silver_rings', 'dark_nails'],
      action: 'candle_light',
      location: 'hotel_room',
      camera: 'slow_zoom',
      lighting: 'candlelight',
      mood: 'romantic',
      shotType: 'cu',
      lens: '85mm',
      composition: 'rot',
      colorGrade: 'cg_golden_shadow',
      pacing: 'pace_contemplative',
    },
    boosters: ['b_cinematic', 'b_35mm', 'b_dark_romance', 'b_particles', 'b_bokeh', 'b_candle_flicker'],
  },
  {
    id: 'rain_mood',
    name: 'Rainy Window Mood',
    icon: '🌧️',
    description: 'Gazing out a rainy window, melancholic beauty',
    scene: {
      ...defaultScene,
      concept: 'window_mood',
      hair: 'messy_bun',
      makeup: 'ethereal_pale',
      outfit: 'cozy_knit',
      accessories: ['silver_rings'],
      action: 'window_gaze',
      location: 'rain_window',
      camera: 'slow_pan',
      lighting: 'overcast',
      mood: 'melancholic',
    },
    boosters: ['b_cinematic', 'b_desaturated', 'b_rain', 'b_smooth', 'b_4k'],
  },
  {
    id: 'grwm_goth',
    name: 'GRWM Goth Glam',
    icon: '💄',
    description: 'Getting ready with dark glam makeup application',
    scene: {
      ...defaultScene,
      concept: 'grwm',
      hair: 'wolf_cut',
      makeup: 'gothic_glam',
      outfit: 'lace_corset',
      accessories: ['choker', 'ear_piercings', 'dark_nails'],
      action: 'lipstick_apply',
      location: 'bathroom_mirror',
      camera: 'static_close',
      lighting: 'warm_lamp',
      mood: 'confident',
    },
    boosters: ['b_photorealistic', 'b_bokeh', 'b_smooth', 'b_coquette_goth'],
  },
  {
    id: 'forest_witch',
    name: 'Forest Witch',
    icon: '🌿',
    description: 'Mystical moment in a misty forest, witchy energy',
    directorMode: true,
    scene: {
      ...defaultScene,
      concept: 'nature_witch',
      hair: 'long_roots',
      makeup: 'dark_fairy',
      outfit: 'gothic_lolita',
      accessories: ['rosary', 'silver_rings', 'tattoos'],
      action: 'head_turn',
      location: 'forest',
      camera: 'orbit',
      lighting: 'overcast',
      mood: 'ethereal',
      shotType: 'ms',
      lens: '50mm',
      composition: 'negative_space',
      colorGrade: 'cg_cool_desat',
      pacing: 'pace_dreamy',
    },
    boosters: ['b_cinematic', 'b_slowmo', 'b_smoke', 'b_witch_core', 'b_particles', 'b_film_halation'],
  },
  {
    id: 'selfie_thirst',
    name: 'Soft Thirst Trap Selfie',
    icon: '🔥',
    description: 'Intimate selfie-style, eye contact, alluring energy',
    scene: {
      ...defaultScene,
      concept: 'thirst_trap',
      hair: 'messy_waves',
      makeup: 'siren_eyes',
      outfit: 'hoodie_thigh_highs',
      accessories: ['choker', 'dark_nails', 'nose_ring'],
      action: 'eye_contact_break',
      location: 'cozy_bedroom',
      camera: 'handheld',
      lighting: 'fairy_lights',
      mood: 'dark_sensual',
    },
    boosters: ['b_photorealistic', 'b_bokeh', 'b_smooth', 'b_main_character', 'b_4k'],
  },
  {
    id: 'director_cinematic',
    name: '🎬 Director\'s Cut: Cinematic',
    icon: '🎬',
    description: 'Full director mode — pro camera, lens, grading, pacing',
    directorMode: true,
    scene: {
      ...defaultScene,
      concept: 'slow_motion_moment',
      hair: 'wolf_cut',
      makeup: 'siren_eyes',
      outfit: 'slip_dress',
      accessories: ['chain_layers', 'silver_rings', 'dark_nails', 'tattoos'],
      action: 'hair_flip',
      location: 'studio',
      camera: 'dolly_push',
      lighting: 'dramatic_side',
      mood: 'powerful',
      shotType: 'mcu',
      lens: 'anamorphic',
      composition: 'centered',
      colorGrade: 'cg_bleach',
      pacing: 'pace_dramatic',
    },
    boosters: ['b_cinematic', 'b_slowmo', 'b_4k', 'b_hair_wind', 'b_film_emulation', 'b_vignette', 'b_film_halation'],
  },
  {
    id: 'director_editorial',
    name: '🎬 Director\'s Cut: Editorial',
    icon: '📸',
    description: 'Fashion editorial direction with magazine-quality framing',
    directorMode: true,
    scene: {
      ...defaultScene,
      concept: 'model_pose',
      hair: 'straight_blunt',
      makeup: 'dramatic_wing',
      outfit: 'oversized_blazer',
      accessories: ['chain_layers', 'ear_piercings', 'dark_nails'],
      action: 'lean_wall',
      location: 'studio',
      camera: 'static_close',
      lighting: 'rembrandt',
      mood: 'confident',
      shotType: 'cowboy',
      lens: '85mm',
      composition: 'golden',
      colorGrade: 'cg_cool_desat',
      pacing: 'pace_dramatic',
    },
    boosters: ['b_editorial', 'b_sharp', 'b_4k', 'b_photorealistic', 'b_pro_lighting', 'b_vignette'],
  },
];

// ─── Prompt Generation ──────────────────────────────────

function findOption(list: OptionItem[], id: string): OptionItem | undefined {
  return list.find(item => item.id === id);
}

export function generatePrompt(
  scene: SceneConfig,
  selectedBoosters: string[],
  aiPlatform: string,
  _socialPlatform: string,
  directorMode: boolean,
): string {
  const isSeedance = aiPlatform === 'seedance2';
  const sections: string[] = [];

  // ── Director header ──
  if (directorMode) {
    const shotType = findOption(directorShotTypes, scene.shotType);
    const lens = findOption(directorLenses, scene.lens);
    const pacing = findOption(directorPacings, scene.pacing);
    const conceptOpt = findOption(concepts, scene.concept);
    const directorHeader = `[DIRECTOR'S VISION: ${conceptOpt?.label || 'Cinematic Scene'} — ${shotType?.label || ''} | ${lens?.label || ''} | ${pacing?.label || 'Natural Rhythm'}]`;
    sections.push(directorHeader);
  }

  // ── Subject Description ──
  const subjectParts: string[] = [];
  subjectParts.push('A young woman in her early 20s');

  const hair = findOption(hairStyles, scene.hair);
  if (hair) subjectParts.push(`with ${hair.prompt}`);

  const makeup = findOption(makeupStyles, scene.makeup);
  if (makeup) subjectParts.push(makeup.prompt);

  const outfit = findOption(outfits, scene.outfit);
  if (outfit) subjectParts.push(outfit.prompt);

  const accList = scene.accessories
    .map(id => findOption(accessories, id))
    .filter(Boolean)
    .map(a => a!.prompt);
  if (accList.length > 0) {
    subjectParts.push(`adorned with ${accList.join(', ')}`);
  }

  sections.push(subjectParts.join(', '));

  // ── Action ──
  const action = findOption(actions, scene.action);
  if (action) {
    const actionText = (isSeedance && action.promptSeedance) ? action.promptSeedance : action.prompt;
    sections.push(`She is ${actionText}`);
  }

  // ── Director Cinematography Block ──
  if (directorMode) {
    const dirParts: string[] = [];

    const shotType = findOption(directorShotTypes, scene.shotType);
    if (shotType) {
      dirParts.push((isSeedance && shotType.promptSeedance) ? shotType.promptSeedance : shotType.prompt);
    }

    const lens = findOption(directorLenses, scene.lens);
    if (lens) dirParts.push(lens.prompt);

    const comp = findOption(directorCompositions, scene.composition);
    if (comp) dirParts.push(comp.prompt);

    if (dirParts.length > 0) {
      sections.push(dirParts.join('. '));
    }
  }

  // ── Location ──
  const location = findOption(locations, scene.location);
  if (location) sections.push(`Set ${location.prompt}`);

  // ── Lighting ──
  const lighting = findOption(lightingOptions, scene.lighting);
  if (lighting) sections.push(lighting.prompt);

  // ── Camera ──
  const camera = findOption(cameraMovements, scene.camera);
  if (camera) sections.push(camera.prompt);

  // ── Director: Color Grade & Pacing ──
  if (directorMode) {
    const colorGrade = findOption(directorColorGrades, scene.colorGrade);
    if (colorGrade) sections.push(colorGrade.prompt);

    const pacing = findOption(directorPacings, scene.pacing);
    if (pacing) sections.push(pacing.prompt);
  }

  // ── Mood ──
  const mood = findOption(moods, scene.mood);
  if (mood) sections.push(mood.prompt);

  // ── No Talking ──
  if (isSeedance) {
    sections.push('Silent, no speech, no mouth movement');
  } else {
    sections.push('No talking, no speech, mouth naturally closed');
  }

  // ── Boosters ──
  const boosterTexts = selectedBoosters
    .map(id => boosters.find(b => b.id === id))
    .filter(Boolean)
    .map(b => b!.prompt);
  if (boosterTexts.length > 0) {
    sections.push(boosterTexts.join(', '));
  }

  // ── Director notes ──
  if (directorMode && scene.directorNotes.trim()) {
    sections.push(`[Director note: ${scene.directorNotes.trim()}]`);
  }

  // ── Transition hint ──
  if (directorMode && scene.transition) {
    const tr = findOption(directorTransitions, scene.transition);
    if (tr && tr.prompt) {
      sections.push(tr.prompt);
    }
  }

  // ── Platform-specific formatting ──
  let prompt: string;

  if (isSeedance) {
    // Seedance: natural flowing language, sentence-based
    prompt = sections.join('. ').replace(/\.\./g, '.');
    if (!boosterTexts.some(t => t.includes('4K'))) {
      prompt += '. High quality, detailed rendering';
    }
    prompt += '. Vertical 9:16 portrait format';
  } else {
    // Kling: subject-first, comma tags at end
    prompt = sections.join('. ').replace(/\.\./g, '.');
    if (!boosterTexts.some(t => t.includes('4K'))) {
      prompt += ', high quality, detailed';
    }
    prompt += ', vertical 9:16 aspect ratio';
  }

  return prompt;
}

// ─── Random Generation ──────────────────────────────────

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomSubset<T>(arr: T[], min: number, max: number): T[] {
  const count = min + Math.floor(Math.random() * (max - min + 1));
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function randomScene(withDirector: boolean): SceneConfig {
  return {
    concept: randomFrom(concepts).id,
    hair: randomFrom(hairStyles).id,
    makeup: randomFrom(makeupStyles).id,
    outfit: randomFrom(outfits).id,
    accessories: randomSubset(accessories, 1, 4).map(a => a.id),
    action: randomFrom(actions).id,
    location: randomFrom(locations).id,
    camera: randomFrom(cameraMovements).id,
    lighting: randomFrom(lightingOptions).id,
    mood: randomFrom(moods).id,
    shotType: withDirector ? randomFrom(directorShotTypes).id : '',
    lens: withDirector ? randomFrom(directorLenses).id : '',
    composition: withDirector ? randomFrom(directorCompositions).id : '',
    colorGrade: withDirector ? randomFrom(directorColorGrades).id : '',
    pacing: withDirector ? randomFrom(directorPacings).id : '',
    transition: '',
    directorNotes: '',
  };
}

export function randomBoosters(withDirector: boolean): string[] {
  const quality = randomSubset(boosters.filter(b => b.category === 'quality'), 1, 2);
  const style = randomSubset(boosters.filter(b => b.category === 'style'), 1, 2);
  const motion = randomSubset(boosters.filter(b => b.category === 'motion'), 0, 2);
  const aesthetic = randomSubset(boosters.filter(b => b.category === 'aesthetic'), 1, 2);
  const director = withDirector ? randomSubset(boosters.filter(b => b.category === 'director'), 0, 2) : [];
  return [...quality, ...style, ...motion, ...aesthetic, ...director].map(b => b.id);
}

// ─── Negative Prompts (Platform-Specific) ───────────────

export const negativePrompts = {
  kling3: 'talking, speaking, open mouth moving, lip sync, singing, bad anatomy, deformed face, blurry, low quality, extra fingers, mutated hands, poorly drawn face, disfigured, ugly, watermark, text, logo, signature, out of frame, worst quality, low resolution, distorted proportions, extra limbs, missing fingers, floating objects, unnatural skin texture',
  seedance2: 'talking, speaking, mouth moving, lip movement, singing, bad anatomy, deformed body, blurry, low quality, extra fingers, mutated hands, poorly drawn, disfigured, ugly, watermark, text, logo, out of frame, worst quality, low resolution, unnatural motion, jittery movement, frozen pose, robotic movement, extra limbs',
};

// ─── Prompt Variations ──────────────────────────────────

export function generateVariations(
  scene: SceneConfig,
  selectedBoosters: string[],
  aiPlatform: string,
  socialPlatform: string,
  directorMode: boolean,
  count: number = 3,
): string[] {
  const base = generatePrompt(scene, selectedBoosters, aiPlatform, socialPlatform, directorMode);

  const variations: string[] = [base];

  const variationMods = [
    // Variation 2: slightly different phrasing
    (p: string) => p
      .replace('A young woman in her early 20s', 'A beautiful young woman, early twenties')
      .replace('She is ', 'The subject is ')
      .replace('mouth naturally closed', 'lips gently pressed together'),
    // Variation 3: more cinematic phrasing
    (p: string) => p
      .replace('A young woman in her early 20s', 'Cinematic portrait of a young woman in her 20s')
      .replace('She is ', 'Captured in the moment, she is ')
      .replace('No talking, no speech', 'Completely silent, no dialogue'),
  ];

  for (let i = 0; i < Math.min(count - 1, variationMods.length); i++) {
    variations.push(variationMods[i](base));
  }

  return variations;
}
