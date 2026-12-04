import React, { useState } from 'react';
import { Volume2, VolumeX, CloudRain, Trees, Coffee, Waves, Radio, Music } from 'lucide-react';
import { useApp, AmbientSoundType } from '../context/AppContext';

export const AudioPlayerWidget: React.FC = () => {
  const { ambientSound, setAmbientSound, ambientVolume, setAmbientVolume } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  const sounds: { id: AmbientSoundType; label: string; icon: React.ReactNode; desc: string }[] = [
    { id: 'rain', label: 'Ilık Yağmur', icon: <CloudRain className="w-4 h-4 text-softblue-700" />, desc: 'Pencereye vuran hafif yağmur' },
    { id: 'forest', label: 'Orman Esintisi', icon: <Trees className="w-4 h-4 text-sage-700" />, desc: 'Ağaçlar arası sakin rüzgar' },
    { id: 'cafe', label: 'Sakin Kafe', icon: <Coffee className="w-4 h-4 text-pink-700" />, desc: 'Uzakta hafif fincan sesleri' },
    { id: 'pink-noise', label: 'Pembe Gürültü', icon: <Waves className="w-4 h-4 text-lavender-700" />, desc: 'Yatıştırıcı doğal frekans' },
    { id: 'white-noise', label: 'Beyaz Gürültü', icon: <Radio className="w-4 h-4 text-ink-600" />, desc: 'Dış sesleri izole eden perde' },
  ];

  return (
    <div className="relative">
      {/* Mini trigger pill */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all shadow-soft-sm ${
          ambientSound !== 'none'
            ? 'bg-lavender-200 text-lavender-900 ring-2 ring-lavender-300 animate-soft-pulse'
            : 'bg-white/80 hover:bg-cream-100 text-ink-700 border border-ink-100'
        }`}
        title="Ortam Sesleri"
      >
        <Music className={`w-3.5 h-3.5 ${ambientSound !== 'none' ? 'text-lavender-800' : 'text-ink-500'}`} />
        <span className="hidden sm:inline">
          {ambientSound !== 'none'
            ? sounds.find(s => s.id === ambientSound)?.label
            : 'Sakin Sesler'}
        </span>
        {ambientSound !== 'none' && (
          <span className="w-2 h-2 rounded-full bg-sage-500 animate-ping"></span>
        )}
      </button>

      {/* Dropdown panel */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-10 mt-1 w-72 p-3 bg-white/95 backdrop-blur-md rounded-2xl shadow-soft-lg border border-lavender-200 z-50 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-cream-300">
              <div className="flex items-center gap-1.5">
                <Music className="w-4 h-4 text-lavender-700" />
                <span className="text-xs font-semibold text-ink-800">Ortam Sesi Terapisi</span>
              </div>
              {ambientSound !== 'none' && (
                <button
                  onClick={() => setAmbientSound('none')}
                  className="text-[11px] text-pink-700 hover:text-pink-800 font-medium"
                >
                  Sustur
                </button>
              )}
            </div>

            <div className="space-y-1.5 mb-3">
              {sounds.map(item => {
                const isActive = ambientSound === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setAmbientSound(isActive ? 'none' : item.id)}
                    className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition-all ${
                      isActive
                        ? 'bg-lavender-100 border border-lavender-300'
                        : 'hover:bg-cream-100 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 rounded-lg bg-white shadow-soft-sm">
                        {item.icon}
                      </div>
                      <div>
                        <div className="text-xs font-medium text-ink-900">{item.label}</div>
                        <div className="text-[10px] text-ink-500">{item.desc}</div>
                      </div>
                    </div>
                    {isActive && (
                      <span className="text-[10px] font-semibold text-lavender-800 bg-lavender-200/60 px-2 py-0.5 rounded-full">
                        Çalıyor
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Volume Slider */}
            {ambientSound !== 'none' && (
              <div className="pt-2 border-t border-cream-300 flex items-center gap-2">
                <button
                  onClick={() => setAmbientVolume(ambientVolume > 0 ? 0 : 0.35)}
                  className="text-ink-500 hover:text-ink-800"
                >
                  {ambientVolume === 0 ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={ambientVolume}
                  onChange={(e) => setAmbientVolume(parseFloat(e.target.value))}
                  className="w-full accent-lavender-500 h-1.5 bg-cream-300 rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-[10px] text-ink-500 w-7 text-right">
                  {Math.round(ambientVolume * 100)}%
                </span>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

