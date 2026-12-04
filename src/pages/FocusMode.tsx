import React, { useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Sparkles,
  Volume2,
  VolumeX,
  CloudRain,
  Trees,
  Coffee,
  Waves,
  Radio,
  CheckSquare,
  BookOpen,
  HeartHandshake,
  X
} from 'lucide-react';
import { useApp, AmbientSoundType } from '../context/AppContext';

export const FocusMode: React.FC = () => {
  const {
    focusTimer,
    startFocusTimer,
    pauseFocusTimer,
    resumeFocusTimer,
    stopFocusTimer,
    completeFocusSession,
    ambientSound,
    setAmbientSound,
    ambientVolume,
    setAmbientVolume,
    tasks,
    subjects,
    playGentleTone,
  } = useApp();

  // Setup state before starting
  const [selectedDuration, setSelectedDuration] = useState<number>(25);
  const [selectedTaskId, setSelectedTaskId] = useState<string>('');
  const [customGoalText, setCustomGoalText] = useState<string>('');

  // Post-session reflection modal
  const [showReflectionModal, setShowReflectionModal] = useState(false);
  const [accomplishedText, setAccomplishedText] = useState('');
  const [reflectionText, setReflectionText] = useState('');

  // Sound options
  const soundOptions: { id: AmbientSoundType; label: string; icon: React.ReactNode }[] = [
    { id: 'none', label: 'Sessiz', icon: <VolumeX className="w-3.5 h-3.5" /> },
    { id: 'rain', label: 'Ilık Yağmur', icon: <CloudRain className="w-3.5 h-3.5 text-softblue-600" /> },
    { id: 'forest', label: 'Orman', icon: <Trees className="w-3.5 h-3.5 text-sage-600" /> },
    { id: 'cafe', label: 'Sakin Kafe', icon: <Coffee className="w-3.5 h-3.5 text-pink-600" /> },
    { id: 'pink-noise', label: 'Pembe Gürültü', icon: <Waves className="w-3.5 h-3.5 text-lavender-600" /> },
    { id: 'white-noise', label: 'Beyaz Gürültü', icon: <Radio className="w-3.5 h-3.5 text-ink-500" /> },
  ];

  // Active task object
  const activeTask = tasks.find(t => t.id === focusTimer.activeTaskId);

  // Minutes and seconds formatting
  const minutes = Math.floor(focusTimer.remainingSeconds / 60);
  const seconds = focusTimer.remainingSeconds % 60;
  const totalSeconds = focusTimer.totalDurationMinutes * 60;
  const progressRatio = totalSeconds > 0
    ? (totalSeconds - focusTimer.remainingSeconds) / totalSeconds
    : 0;

  const handleStart = () => {
    startFocusTimer(selectedDuration, selectedTaskId || undefined);
  };

  const handleFinishEarly = () => {
    setShowReflectionModal(true);
  };

  const handleSaveReflection = (e: React.FormEvent) => {
    e.preventDefault();
    completeFocusSession(
      accomplishedText.trim() || activeTask?.title || 'Odak seansı başarıyla tamamlandı.',
      reflectionText.trim()
    );
    setShowReflectionModal(false);
    setAccomplishedText('');
    setReflectionText('');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-24 text-center">
      {/* 1. Header Minimal Intro */}
      <div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lavender-100 text-lavender-900 text-xs font-semibold mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          Sakin Odak Alanı
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-900">
          Zihnini Yatıştır & Akışa Bırak
        </h1>
        <p className="text-xs sm:text-sm text-ink-500 mt-1 max-w-md mx-auto">
          Zorunluluk değil, kendine ayırdığın nazik bir odak zamanı.
        </p>
      </div>

      {/* 2. Main Focus Card with Giant Calming Timer */}
      <div className="bg-white p-8 sm:p-12 rounded-4xl border border-cream-300 shadow-soft-md relative overflow-hidden">
        {/* Soft breathing background aura */}
        <div
          className={`absolute inset-0 bg-gradient-to-b from-lavender-100/40 via-cream-50/20 to-sage-100/30 -z-0 pointer-events-none transition-all duration-1000 ${
            focusTimer.isActive && !focusTimer.isPaused ? 'animate-soft-pulse' : ''
          }`}
        />

        {/* Current Active Task Display Banner */}
        <div className="relative z-10 mb-6">
          {focusTimer.isActive ? (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-lavender-100 text-lavender-900 text-xs font-semibold max-w-md mx-auto shadow-soft-sm">
              <CheckSquare className="w-4 h-4 text-lavender-700 shrink-0" />
              <span className="truncate">
                {activeTask ? activeTask.title : customGoalText || 'Genel Odak Seansı'}
              </span>
            </div>
          ) : (
            <div className="max-w-md mx-auto space-y-2">
              <label className="block text-xs font-medium text-ink-600">
                Bu seansta neye odaklanmak istersin? (İsteğe bağlı)
              </label>
              <select
                value={selectedTaskId}
                onChange={(e) => setSelectedTaskId(e.target.value)}
                className="w-full px-3.5 py-2 rounded-2xl bg-cream-50 border border-cream-300 text-xs text-ink-800 focus:outline-none focus:ring-2 focus:ring-lavender-400"
              >
                <option value="">Hedef seç (veya serbest çalış)</option>
                {tasks
                  .filter(t => !t.completed)
                  .map(t => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
              </select>
            </div>
          )}
        </div>

        {/* Large Aesthetic Circular Timer */}
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 mx-auto my-4 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            {/* Background ring */}
            <circle
              cx="50"
              cy="50"
              r="44"
              stroke="#F0ECE4"
              strokeWidth="5"
              fill="none"
            />
            {/* Calming progress stroke */}
            <circle
              cx="50"
              cy="50"
              r="44"
              stroke="#A795CC"
              strokeWidth="5"
              strokeDasharray={276.46}
              strokeDashoffset={276.46 * (1 - progressRatio)}
              strokeLinecap="round"
              fill="none"
              className="transition-all duration-700 ease-out"
            />
          </svg>

          {/* Center Digital Display */}
          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className="font-mono text-5xl sm:text-6xl font-light text-ink-900 tracking-tighter">
              {minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
            </span>
            <span className="text-xs text-ink-500 font-medium mt-1">
              {focusTimer.isPaused
                ? 'Donduruldu ⏸'
                : focusTimer.isActive
                ? 'Derin akıştasın 🌿'
                : 'Başlamaya hazır'}
            </span>
          </div>
        </div>

        {/* Duration Selectors when Idle */}
        {!focusTimer.isActive && (
          <div className="relative z-10 flex items-center justify-center gap-2 mt-4 flex-wrap">
            {[15, 25, 45, 60].map(mins => (
              <button
                key={mins}
                onClick={() => setSelectedDuration(mins)}
                className={`px-4 py-2 rounded-2xl text-xs font-semibold transition-all ${
                  selectedDuration === mins
                    ? 'bg-lavender-300 text-lavender-900 shadow-soft-sm scale-105'
                    : 'bg-cream-100 hover:bg-cream-200 text-ink-700'
                }`}
              >
                {mins} Dk
              </button>
            ))}
          </div>
        )}

        {/* Timer Control Buttons */}
        <div className="relative z-10 flex items-center justify-center gap-3 mt-6">
          {!focusTimer.isActive ? (
            <button
              onClick={handleStart}
              className="px-8 py-3.5 rounded-full bg-lavender-300 hover:bg-lavender-400 text-lavender-900 text-sm font-semibold flex items-center gap-2.5 shadow-soft transition-all active:scale-95"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Odaklanmaya Başla</span>
            </button>
          ) : (
            <>
              {focusTimer.isPaused ? (
                <button
                  onClick={resumeFocusTimer}
                  className="px-6 py-3 rounded-full bg-sage-200 hover:bg-sage-300 text-sage-900 text-xs font-semibold flex items-center gap-2 transition-all shadow-soft-sm"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Devam Et
                </button>
              ) : (
                <button
                  onClick={pauseFocusTimer}
                  className="px-6 py-3 rounded-full bg-cream-300 hover:bg-cream-400 text-ink-800 text-xs font-semibold flex items-center gap-2 transition-all"
                >
                  <Pause className="w-4 h-4" />
                  Mola Ver
                </button>
              )}

              <button
                onClick={handleFinishEarly}
                className="px-6 py-3 rounded-full bg-lavender-200 hover:bg-lavender-300 text-lavender-900 text-xs font-semibold flex items-center gap-2 transition-all shadow-soft-sm"
              >
                <CheckCircle2 className="w-4 h-4" />
                Seansı Tamamla
              </button>

              <button
                onClick={stopFocusTimer}
                className="p-3 rounded-full bg-cream-100 hover:bg-pink-100 text-ink-500 hover:text-pink-700 transition-all"
                title="Sıfırla"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* 3. Ambient Sound Selector Bar */}
      <div className="bg-white p-5 rounded-3xl border border-cream-300 shadow-soft-sm text-left">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-cream-200">
          <div className="flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-lavender-700" />
            <h2 className="text-xs font-semibold text-ink-900">Arka Plan Rahatlatıcı Ses</h2>
          </div>
          {ambientSound !== 'none' && (
            <span className="text-[10px] text-sage-700 font-semibold bg-sage-100 px-2 py-0.5 rounded-full">
              Şu an çalıyor 🎶
            </span>
          )}
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {soundOptions.map(sound => {
            const isPlaying = ambientSound === sound.id;
            return (
              <button
                key={sound.id}
                onClick={() => setAmbientSound(sound.id)}
                className={`p-2.5 rounded-2xl flex flex-col items-center justify-center gap-1.5 text-xs font-medium transition-all ${
                  isPlaying
                    ? 'bg-lavender-200 text-lavender-900 ring-2 ring-lavender-400 font-semibold shadow-soft-sm'
                    : 'bg-cream-50 hover:bg-cream-100 text-ink-700 border border-cream-200'
                }`}
              >
                {sound.icon}
                <span className="text-[11px] truncate">{sound.label}</span>
              </button>
            );
          })}
        </div>

        {/* Volume slider */}
        {ambientSound !== 'none' && (
          <div className="mt-4 pt-3 border-t border-cream-200 flex items-center gap-3">
            <span className="text-xs text-ink-500">Ses Düzeyi:</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={ambientVolume}
              onChange={(e) => setAmbientVolume(parseFloat(e.target.value))}
              className="w-full accent-lavender-500 h-1.5 bg-cream-200 rounded-lg cursor-pointer"
            />
            <span className="text-xs font-mono text-ink-600 w-8">
              {Math.round(ambientVolume * 100)}%
            </span>
          </div>
        )}
      </div>

      {/* 4. Post-Session Completion / Reflection Modal */}
      {showReflectionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 text-left">
          <div
            className="fixed inset-0 bg-ink-900/30 backdrop-blur-sm"
            onClick={() => setShowReflectionModal(false)}
          />
          <div className="relative w-full max-w-md bg-cream-50 rounded-3xl p-6 shadow-soft-lg border border-lavender-200 z-10 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-cream-300">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-2xl bg-sage-100 text-sage-800">
                  <CheckCircle2 className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-ink-900">Seansı Tamamla</h3>
                  <p className="text-[11px] text-ink-500">Küçük de olsa her adım değerlidir</p>
                </div>
              </div>
              <button
                onClick={() => setShowReflectionModal(false)}
                className="p-1 rounded-full text-ink-400 hover:text-ink-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveReflection} className="space-y-3.5">
              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">
                  Neler başardın?
                </label>
                <input
                  type="text"
                  placeholder="örn: 4 sayfa özet çıkardım ve 2 problem çözdüm"
                  value={accomplishedText}
                  onChange={(e) => setAccomplishedText(e.target.value)}
                  autoFocus
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-lavender-200 text-xs text-ink-900"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">
                  Kendine Not & Duygu (İsteğe Bağlı)
                </label>
                <textarea
                  rows={3}
                  placeholder="örn: Başta zorlandım ama 10. dakikadan sonra akışa geçtim..."
                  value={reflectionText}
                  onChange={(e) => setReflectionText(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-cream-300 text-xs text-ink-900"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowReflectionModal(false)}
                  className="px-4 py-2 rounded-xl text-xs text-ink-600 hover:bg-cream-200"
                >
                  Vazgeç
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-lavender-300 hover:bg-lavender-400 text-lavender-900 shadow-soft-sm"
                >
                  Seansı Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

