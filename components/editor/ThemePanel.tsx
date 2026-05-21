'use client';

import { PortalConfig, PortalTheme, THEME_PRESETS, ThemePreset } from '@/lib/types';
import { cn } from '@/lib/utils';

const PRESETS: { id: ThemePreset; label: string; desc: string; colors: string[] }[] = [
  {
    id: 'stripe',
    label: 'Stripe',
    desc: 'Purple accent, clean white',
    colors: ['#635BFF', '#ffffff', '#0a2540'],
  },
  {
    id: 'linear',
    label: 'Linear',
    desc: 'Dark mode, indigo',
    colors: ['#5E6AD2', '#0f0f13', '#f2f2f2'],
  },
  {
    id: 'vercel',
    label: 'Vercel',
    desc: 'Minimal black & white',
    colors: ['#000000', '#ffffff', '#111111'],
  },
  {
    id: 'custom',
    label: 'Custom',
    desc: 'Indigo, clean white',
    colors: ['#6366f1', '#ffffff', '#111827'],
  },
];

interface ThemePanelProps {
  config: PortalConfig;
  onThemeChange: (theme: PortalTheme) => void;
}

export function ThemePanel({ config, onThemeChange }: ThemePanelProps) {
  const activePreset = config.theme.preset;

  const applyPreset = (preset: ThemePreset) => {
    onThemeChange({
      ...THEME_PRESETS[preset],
      preset,
    });
  };

  return (
    <div className="p-4 space-y-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
          Theme Presets
        </p>
        <div className="space-y-2">
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => applyPreset(preset.id)}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl border text-left transition-all',
                activePreset === preset.id
                  ? 'border-indigo-300 bg-indigo-50'
                  : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'
              )}
            >
              {/* Color swatches */}
              <div className="flex gap-1 shrink-0">
                {preset.colors.map((c, i) => (
                  <div
                    key={i}
                    className="w-4 h-4 rounded-full border border-gray-200"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
              <div>
                <p className={cn('text-sm font-medium', activePreset === preset.id ? 'text-indigo-700' : 'text-gray-800')}>
                  {preset.label}
                </p>
                <p className="text-xs text-gray-400">{preset.desc}</p>
              </div>
              {activePreset === preset.id && (
                <div className="ml-auto w-4 h-4 rounded-full bg-indigo-500 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-100 pt-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
          Primary Color
        </p>
        <div className="flex items-center gap-3">
          <input
            type="color"
            value={config.theme.primaryColor}
            onChange={(e) =>
              onThemeChange({ ...config.theme, primaryColor: e.target.value, preset: 'custom' })
            }
            className="w-8 h-8 rounded-lg border border-gray-200 cursor-pointer p-0.5"
          />
          <span className="text-sm font-mono text-gray-600">{config.theme.primaryColor}</span>
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
          Dark Mode
        </p>
        <button
          onClick={() => onThemeChange({ ...config.theme, darkMode: !config.theme.darkMode })}
          className={cn(
            'flex items-center gap-2 text-sm px-3 py-2 rounded-lg border transition-all',
            config.theme.darkMode
              ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
              : 'border-gray-200 text-gray-600 hover:border-gray-300'
          )}
        >
          <span>{config.theme.darkMode ? '🌙' : '☀️'}</span>
          {config.theme.darkMode ? 'Dark mode on' : 'Light mode'}
        </button>
      </div>
    </div>
  );
}
