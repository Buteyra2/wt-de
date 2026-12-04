import React, { useState } from 'react';
import {
  Sparkles,
  Plus,
  CheckCircle2,
  Circle,
  Calendar,
  Clock,
  Heart,
  Droplets,
  Target,
  Smile,
  Moon,
  Trash2,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Habits: React.FC = () => {
  const { habits, toggleHabitDay, addHabit, deleteHabit } = useApp();

  const [newHabitOpen, setNewHabitOpen] = useState(false);
  const [habitTitle, setHabitTitle] = useState('');
  const [habitCategory, setHabitCategory] = useState('Günün Rutini');
  const [habitReminder, setHabitReminder] = useState('09:00');
  const [habitFreq, setHabitFreq] = useState<'daily' | 'weekdays' | '3days'>('daily');

  const todayStr = new Date().toISOString().split('T')[0];

  // Past 7 days array for the weekly tracking matrix
  const past7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dateStr = d.toISOString().split('T')[0];
    const dayName = d.toLocaleDateString('tr-TR', { weekday: 'narrow' });
    const isToday = dateStr === todayStr;
    return { dateStr, dayName, isToday };
  });

  const handleCreateHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!habitTitle.trim()) return;
    addHabit({
      title: habitTitle.trim(),
      category: habitCategory,
      frequency: habitFreq,
      reminderTime: habitReminder,
      icon: 'Sparkles',
      color: '#EAE5F5',
    });
    setHabitTitle('');
    setNewHabitOpen(false);
  };

  return (
    <div className="space-y-6 pb-24 max-w-4xl mx-auto">
      {/* 1. Header Banner */}
      <div className="bg-gradient-to-br from-lavender-50 via-cream-100 to-sage-50 p-6 sm:p-8 rounded-4xl border border-lavender-200 shadow-soft-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-white/80 text-lavender-800 shadow-soft-sm">
              <Sparkles className="w-5 h-5" />
            </span>
            <h1 className="font-serif text-2xl font-semibold text-ink-900">Alışkanlıklar & Rutinler</h1>
          </div>
          <p className="text-xs text-ink-600 mt-1 max-w-lg leading-relaxed">
            Zincir kırmak yok; her gün yeni ve taze bir başlangıçtır. Kendine suçluluk yüklemeden, küçük ritimlerle ilerle 🌿
          </p>
        </div>

        <button
          onClick={() => setNewHabitOpen(true)}
          className="self-start sm:self-auto px-4 py-2.5 rounded-2xl bg-lavender-300 hover:bg-lavender-400 text-lavender-900 text-xs font-semibold flex items-center gap-2 shadow-soft-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Yeni Alışkanlık</span>
        </button>
      </div>

      {/* 2. Gentle Philosophy Note */}
      <div className="bg-white p-4 rounded-3xl border border-cream-300 flex items-center gap-3">
        <span className="text-xl">🌸</span>
        <p className="text-xs text-ink-600 leading-relaxed">
          <strong className="text-ink-900 font-semibold">ADHD Dostu Yaklaşım:</strong> Birkaç gün ara vermiş olsan bile asla sıfırlanmazsın. İstediğin an aynı yerden cezasız devam edebilirsin.
        </p>
      </div>

      {/* 3. 7-Day Habit Matrix */}
      <div className="bg-white p-6 rounded-4xl border border-cream-300 shadow-soft-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-cream-200">
          <h2 className="text-sm font-semibold text-ink-900">Son 7 Günün Ritmi</h2>
          <span className="text-xs text-ink-500">Kutucuklara tıklayarak işaretle</span>
        </div>

        {habits.length === 0 ? (
          <div className="py-8 text-center space-y-2">
            <Sparkles className="w-8 h-8 text-ink-300 mx-auto" />
            <h3 className="text-xs font-semibold text-ink-800">İlk alışkanlığını oluşturabilirsin.</h3>
            <p className="text-[11px] text-ink-400 max-w-sm mx-auto">
              Günde 1 bardak ılık su içmek veya 2 dakika camı açıp nefes almak gibi minik bir rutinle başla.
            </p>
            <button
              onClick={() => setNewHabitOpen(true)}
              className="mt-2 px-4 py-2 rounded-2xl bg-lavender-200 hover:bg-lavender-300 text-lavender-900 text-xs font-semibold"
            >
              Alışkanlık Ekle
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {habits.map(habit => {
              const completedCount = past7Days.filter(d => habit.history[d.dateStr]).length;
              const completionRate = Math.round((completedCount / 7) * 100);

              return (
                <div
                  key={habit.id}
                  className="p-4 rounded-3xl bg-cream-50 hover:bg-cream-100/70 border border-cream-200 transition-all flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                >
                  {/* Habit title & details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-ink-900">{habit.title}</span>
                      <span className="text-[10px] bg-white text-ink-600 px-2 py-0.5 rounded-full border border-cream-300 font-medium">
                        {habit.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-[11px] text-ink-500 mt-1">
                      <span>Saat: {habit.reminderTime || 'Esnek'}</span>
                      <span>•</span>
                      <span className="text-sage-700 font-medium">7 günde {completedCount} gün yapıldı (%{completionRate})</span>
                    </div>
                  </div>

                  {/* 7-Day Dots / Checkboxes */}
                  <div className="flex items-center gap-2 self-end sm:self-center">
                    {past7Days.map(d => {
                      const isDone = Boolean(habit.history[d.dateStr]);
                      return (
                        <div key={d.dateStr} className="flex flex-col items-center">
                          <span className={`text-[9px] mb-1 font-semibold ${d.isToday ? 'text-lavender-900' : 'text-ink-400'}`}>
                            {d.dayName}
                          </span>
                          <button
                            onClick={() => toggleHabitDay(habit.id, d.dateStr)}
                            className={`w-7 h-7 rounded-xl flex items-center justify-center transition-all ${
                              isDone
                                ? 'bg-sage-400 text-white shadow-soft-sm scale-105'
                                : d.isToday
                                ? 'bg-white border-2 border-lavender-300 text-transparent hover:border-sage-400'
                                : 'bg-cream-200 text-transparent hover:bg-cream-300'
                            }`}
                            title={`${d.dateStr}: ${isDone ? 'Tamamlandı' : 'Tamamlanmadı'}`}
                          >
                            <CheckCircle2 className={`w-4 h-4 ${isDone ? 'opacity-100' : 'opacity-0'}`} />
                          </button>
                        </div>
                      );
                    })}

                    <button
                      onClick={() => deleteHabit(habit.id)}
                      className="p-1.5 ml-2 text-ink-300 hover:text-pink-700 rounded-lg"
                      title="Alışkanlığı sil"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 4. Add Habit Modal */}
      {newHabitOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-ink-900/30 backdrop-blur-sm"
            onClick={() => setNewHabitOpen(false)}
          />
          <div className="relative w-full max-w-md bg-cream-50 rounded-4xl p-6 shadow-soft-lg border border-lavender-200 z-10 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-cream-300">
              <h3 className="text-sm font-semibold text-ink-900">Yeni Alışkanlık Oluştur</h3>
              <button
                onClick={() => setNewHabitOpen(false)}
                className="p-1 rounded-full text-ink-400 hover:text-ink-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateHabit} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">Alışkanlık Adı</label>
                <input
                  type="text"
                  placeholder="örn: 10 dakika nefes ve esneme egzersizi"
                  value={habitTitle}
                  onChange={(e) => setHabitTitle(e.target.value)}
                  required
                  autoFocus
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-lavender-200 text-xs text-ink-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-ink-700 mb-1">Kategori</label>
                  <input
                    type="text"
                    value={habitCategory}
                    onChange={(e) => setHabitCategory(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-cream-300 text-xs text-ink-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-ink-700 mb-1">Hatırlatma Saati</label>
                  <input
                    type="time"
                    value={habitReminder}
                    onChange={(e) => setHabitReminder(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-cream-300 text-xs text-ink-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">Sıklık Tercihi</label>
                <select
                  value={habitFreq}
                  onChange={(e) => setHabitFreq(e.target.value as any)}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-cream-300 text-xs text-ink-900"
                >
                  <option value="daily">Her Gün</option>
                  <option value="weekdays">Hafta İçi</option>
                  <option value="3days">Haftada 3 Gün</option>
                </select>
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setNewHabitOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs text-ink-600 hover:bg-cream-200"
                >
                  Vazgeç
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-lavender-300 hover:bg-lavender-400 text-lavender-900"
                >
                  Alışkanlığı Başlat
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
