import {
  Camera,
  Film,
  Shirt,
  Sparkles,
  Box,
  Palette,
  Smile,
  Briefcase,
  Wand2,
} from 'lucide-react';

export const IMAGE_STYLE_OPTIONS = [
  { id: 'realistic', label: 'Realistic', icon: Camera, hint: 'Photoreal · 1:1' },
  { id: 'cinematic', label: 'Cinematic', icon: Film, hint: 'Film look · 16:9' },
  { id: 'fashion', label: 'Fashion', icon: Shirt, hint: 'Editorial · 4:5' },
  { id: 'anime', label: 'Anime', icon: Sparkles, hint: 'Stylized · 4:5' },
  { id: 'product', label: '3D / Product', icon: Box, hint: 'Studio · 1:1' },
  { id: 'digital_art', label: 'Digital Art', icon: Palette, hint: 'Concept · 1:1' },
  { id: 'funny', label: 'Funny', icon: Smile, hint: 'Cartoon · 1:1' },
  { id: 'professional', label: 'Professional', icon: Briefcase, hint: 'Corporate · 3:2' },
];

function ImageStyleControls({ style, setStyle, autoEnhance, setAutoEnhance }) {
  return (
    <div className="space-y-4">
      <div>
        <div className="mb-2 flex items-center justify-between">
          <label className="text-sm font-medium text-slate-700">Style</label>
          <span className="text-[11px] text-slate-500">
            Tuned model + lighting + framing per style
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {IMAGE_STYLE_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const active = style === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStyle(opt.id)}
                title={opt.hint}
                className={`flex flex-col items-start gap-0.5 rounded-xl border px-3 py-2.5 text-left transition ${
                  active
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-sm'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span className="flex items-center gap-2 text-sm font-medium">
                  <Icon className="h-4 w-4" />
                  {opt.label}
                </span>
                <span
                  className={`text-[11px] ${
                    active ? 'text-indigo-500' : 'text-slate-400'
                  }`}
                >
                  {opt.hint}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setAutoEnhance(!autoEnhance)}
        className={`group inline-flex items-center gap-2.5 rounded-xl border px-3 py-2 text-xs font-medium transition ${
          autoEnhance
            ? 'border-indigo-200 bg-indigo-50/60 text-indigo-700'
            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
        }`}
      >
        <span
          className={`flex h-7 w-12 flex-shrink-0 items-center rounded-full p-0.5 transition ${
            autoEnhance ? 'bg-indigo-500' : 'bg-slate-300'
          }`}
        >
          <span
            className={`h-6 w-6 rounded-full bg-white shadow-sm transition ${
              autoEnhance ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </span>
        <Wand2 className="h-3.5 w-3.5" />
        <span>
          Auto-enhance prompt
          <span className="ml-1 font-bold">{autoEnhance ? 'ON' : 'OFF'}</span>
        </span>
        <span className="hidden text-[11px] font-normal text-slate-400 sm:inline">
          — short prompts get expanded for better results
        </span>
      </button>
    </div>
  );
}

export default ImageStyleControls;
