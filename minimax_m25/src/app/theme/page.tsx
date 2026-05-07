'use client';

import { useTheme } from '@/lib/ThemeContext';

const themes = [
  { id: 'minimal', name: 'Minimal Mono', description: 'Clean, modern black & white aesthetic' },
  { id: 'paper', name: 'Paper Editorial', description: 'Warm, literary feel with serif typography' },
  { id: 'retro', name: 'Retro Warm', description: '70s nostalgic browns and oranges' },
];

export default function Theme() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-4" style={{ color: 'var(--foreground)' }}>Theme Switcher</h1>
      <p className="text-lg mb-8" style={{ color: 'var(--muted)' }}>
        Switch between three distinct themes to customize your experience.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {themes.map((t) => (
          <button
            key={t.id}
            onClick={() => setTheme(t.id as 'minimal' | 'paper' | 'retro')}
            className={`p-6 rounded-lg border text-left transition-all ${
              theme === t.id ? 'ring-2' : 'hover:shadow-md'
            }`}
            style={{ 
              backgroundColor: 'var(--card)', 
              borderColor: theme === t.id ? 'var(--accent)' : 'var(--border)',
              '--tw-ring-color': 'var(--accent)'
            }}
          >
            <div 
              className="w-full h-24 rounded mb-4 flex gap-2 p-2"
              style={{ backgroundColor: t.id === 'minimal' ? '#fff' : t.id === 'paper' ? '#fdfbf7' : '#3d3530' }}
            >
              {t.id === 'minimal' && (
                <>
                  <div className="flex-1 bg-gray-200 rounded" />
                  <div className="flex-1 bg-gray-100 rounded" />
                </>
              )}
              {t.id === 'paper' && (
                <>
                  <div className="flex-1 bg-amber-100 rounded" />
                  <div className="flex-1 bg-amber-50 rounded" />
                </>
              )}
              {t.id === 'retro' && (
                <>
                  <div className="flex-1 bg-orange-400 rounded" />
                  <div className="flex-1 bg-amber-700 rounded" />
                </>
              )}
            </div>
            <h3 className="font-semibold mb-1" style={{ color: 'var(--foreground)' }}>{t.name}</h3>
            <p className="text-sm" style={{ color: 'var(--muted)' }}>{t.description}</p>
          </button>
        ))}
      </div>

      <div className="p-6 rounded-lg border" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}>
        <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--foreground)' }}>Current Theme Preview</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded" style={{ backgroundColor: 'var(--background)' }}>
            <p className="text-sm mb-2" style={{ color: 'var(--muted)' }}>Background</p>
            <div className="text-xs font-mono" style={{ color: 'var(--foreground)' }}>
              var(--background)
            </div>
          </div>
          <div className="p-4 rounded" style={{ backgroundColor: 'var(--foreground)' }}>
            <p className="text-sm mb-2" style={{ color: 'var(--muted)' }}>Foreground</p>
            <div className="text-xs font-mono" style={{ color: 'var(--background)' }}>
              var(--foreground)
            </div>
          </div>
          <div className="p-4 rounded" style={{ backgroundColor: 'var(--accent)' }}>
            <p className="text-sm mb-2" style={{ color: '#fff' }}>Accent</p>
            <div className="text-xs font-mono" style={{ color: '#fff' }}>
              var(--accent)
            </div>
          </div>
          <div className="p-4 rounded" style={{ backgroundColor: 'var(--muted)' }}>
            <p className="text-sm mb-2" style={{ color: 'var(--background)' }}>Muted</p>
            <div className="text-xs font-mono" style={{ color: 'var(--background)' }}>
              var(--muted)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}