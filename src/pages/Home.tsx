import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  Circle,
  Plus,
  Play,
  Clock,
  BookOpen,
  Calendar,
  Smile,
  Zap,
  ArrowRight,
  Heart,
  ChevronRight,
  TrendingUp,
  Brain,
  ListChecks,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MoodType } from '../types';
import { InformationalTip } from '../components/InformationalTip';

export const Home: React.FC = () => {
  const {
    profile,
    tasks,
    toggleTaskComplete,
    setCurrentTab,
    setQuickAddOpen,
    studySessions,
    todayMoodCheckin,
    saveMoodCheckin,
    startFocusTimer,
  } = useApp();

  const todayStr = new Date().toISOString().split('T')[0];
  const formattedDate = new Date().toLocaleDateString('tr-TR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  // Today's real tasks
  const todayTasks = tasks.filter(t => t.dueDate === todayStr);
  const completedTodayTasks = todayTasks.filter(t => t.completed);
  const completionPercentage = todayTasks.length > 0
    ? Math.round((completedTodayTasks.length / todayTasks.length) * 100)
    : 0;

  // Today's study time
  const todaySessions = studySessions.filter(s => s.date === todayStr);
  const todayStudyMinutes = todaySessions.reduce((acc, s) => acc + s.durationMinutes, 0);

  // Mood selection state
  const [selectedEnergy, setSelectedEnergy] = useState<number>(todayMoodCheckin?.energyLevel || 3);
  const [selectedMood, setSelectedMood] = useState<MoodType>(todayMoodCheckin?.mood || 'focused');
  const [moodSaved, setMoodSaved] = useState<boolean>(Boolean(todayMoodCheckin));

  const moodOptions: { type: MoodType; label: string; icon: string; bg: string }[] = [
    { type: 'peaceful', label: 'Huzurlu', icon: '🍃', bg: 'bg-sage-100' },
    { type: 'calm', label: 'Sakin', icon: '🌸', bg: 'bg-lavender-100' },
    { type: 'focused', label: 'Odaklı', icon: '🎯', bg: 'bg-softblue-100' },
    { type: 'energetic', label: 'Canlı', icon: '✨', bg: 'bg-pink-100' },
    { type: 'tired', label: 'Yorgun', icon: '☕️', bg: 'bg-cream-300' },
    { type: 'anxious', label: 'Kaygılı', icon: '🫂', bg: 'bg-lavender-50' },
  ];

  const handleSaveMood = (mood: MoodType, energy: number) => {
    setSelectedMood(mood);
    setSelectedEnergy(energy);
    saveMoodCheckin({
      date: todayStr,
      energyLevel: energy,
      mood: mood,
      focusLevel: energy,
      note: 'Hızlı günlük kontrolü yapıldı.',
    });
    setMoodSaved(true);
  };

  const displayName = profile.firstName
    ? `${profile.firstName}`
    : profile.displayName || 'Kullanıcı';

  return (
    <div className="space-y-6 pb-20 max-w-4xl mx-auto">
      {/* 1. Header Greeting & Date */}
      <section className="bg-gradient-to-br from-cream-100 via-lavender-50 to-pink-50 p-6 sm:p-8 rounded-4xl border border-lavender-200 shadow-soft-sm relative overflow-hidden">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/70 text-ink-600 text-xs font-medium mb-3 border border-cream-300">
            <Calendar className="w-3.5 h-3.5 text-lavender-700" />
            <span>{formattedDate}</span>
          </div>

          <h1 className="font-serif text-2xl sm:text-3xl text-ink-900 font-semibold tracking-tight">
            Bugün kendin için ne yapmak istersin, {displayName}?
          </h1>

          <p className="text-xs sm:text-sm text-ink-600 mt-2 max-w-xl leading-relaxed">
            Mükemmel olmak zorunda değilsin. Bugün sadece tek bir küçük adıma odaklanmak bile büyük bir zaferdir 🌱
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-5">
            <button
              onClick={() => {
                startFocusTimer(25);
                setCurrentTab('focus');
              }}
              className="px-4 py-2.5 rounded-2xl bg-lavender-300 hover:bg-lavender-400 text-lavender-900 text-xs font-semibold flex items-center gap-2 shadow-soft-sm transition-all active:scale-95"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>25 Dk Sakin Odak Başlat</span>
            </button>

            <button
              onClick={() => setQuickAddOpen(true)}
              className="px-4 py-2.5 rounded-2xl bg-white hover:bg-cream-100 text-ink-800 text-xs font-medium border border-cream-300 flex items-center gap-2 transition-all shadow-soft-sm"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Yeni Görev Ekle</span>
            </button>

            <button
              onClick={() => setCurrentTab('breakdown')}
              className="px-4 py-2.5 rounded-2xl bg-sage-200/80 hover:bg-sage-300 text-sage-900 text-xs font-medium flex items-center gap-2 transition-all shadow-soft-sm"
            >
              <Brain className="w-3.5 h-3.5" />
              <span>Birlikte Başlayalım (30 Şablon)</span>
            </button>
          </div>
        </div>

        {/* Decorative soft pastel shapes in background */}
        <div className="absolute right-0 top-0 w-56 h-56 bg-lavender-200/40 rounded-full blur-3xl -z-0 pointer-events-none" />
        <div className="absolute right-24 bottom-0 w-44 h-44 bg-pink-200/40 rounded-full blur-2xl -z-0 pointer-events-none" />
      </section>

      {/* 2. Visual Daily Progress & Quick Overview Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Progress Ring Card */}
        <div className="bg-white p-5 rounded-3xl border border-cream-300 shadow-soft-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold text-ink-500 uppercase tracking-wider">Bugünün Ritmi</span>
            <div className="text-xl font-bold text-ink-900 mt-1">
              {completedTodayTasks.length} / {todayTasks.length} Görev
            </div>
            <p className="text-[11px] text-sage-700 font-medium mt-0.5">
              {todayTasks.length === 0
                ? 'Planlanmış görev yok'
                : completionPercentage === 100
                ? 'Tüm hedefler tamamlandı! 🌿'
                : `%${completionPercentage} tamamlandı`}
            </p>
          </div>

          <div className="relative w-14 h-14 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-cream-300"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-sage-500 transition-all duration-700 ease-out"
                strokeDasharray={`${completionPercentage}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <span className="absolute text-[11px] font-semibold text-ink-800">
              %{completionPercentage}
            </span>
          </div>
        </div>

        {/* Study Time Card */}
        <div className="bg-white p-5 rounded-3xl border border-cream-300 shadow-soft-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold text-ink-500 uppercase tracking-wider">Çalışma Süresi</span>
            <div className="text-xl font-bold text-ink-900 mt-1">
              {todayStudyMinutes} Dakika
            </div>
            <p className="text-[11px] text-softblue-700 font-medium mt-0.5">
              {todaySessions.length > 0 ? `${todaySessions.length} odak oturumu yapıldı` : 'Bugün henüz seans yok'}
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-softblue-100 flex items-center justify-center text-softblue-700">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        {/* Task Breakdown Prompt */}
        <div
          onClick={() => setCurrentTab('breakdown')}
          className="bg-gradient-to-br from-sage-100/70 to-cream-100 p-5 rounded-3xl border border-sage-200 shadow-soft-sm flex items-center justify-between cursor-pointer hover:shadow-soft transition-all"
        >
          <div>
            <span className="text-[11px] font-semibold text-sage-800 uppercase tracking-wider">Birlikte Başlayalım</span>
            <div className="text-sm font-semibold text-ink-900 mt-1">
              Büyük bir görev mi var?
            </div>
            <p className="text-[11px] text-ink-600 mt-0.5">
              30 hazır şablon ile parçala 🍃
            </p>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center text-sage-700 shadow-soft-sm">
            <Brain className="w-5 h-5" />
          </div>
        </div>
      </section>

      {/* 3. Energy & Mood Check-In Widget (Private by default!) */}
      <section className="bg-white p-6 rounded-3xl border border-cream-300 shadow-soft-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-xl bg-pink-100 text-pink-700">
              <Smile className="w-4 h-4" />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-ink-900">Günlük Enerji & Ruh Hali Kontrolü</h2>
              <p className="text-xs text-ink-500">Bu kayıtlar tamamen sana özeldir, asla paylaşılmaz</p>
            </div>
          </div>
          {moodSaved && (
            <span className="text-[11px] font-medium text-sage-700 bg-sage-100 px-2.5 py-1 rounded-full">
              ✓ Kaydedildi
            </span>
          )}
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-4">
          {moodOptions.map(m => {
            const isSelected = selectedMood === m.type;
            return (
              <button
                key={m.type}
                onClick={() => handleSaveMood(m.type, selectedEnergy)}
                className={`p-3 rounded-2xl flex flex-col items-center justify-center text-center transition-all ${
                  isSelected
                    ? `${m.bg} ring-2 ring-lavender-400 font-semibold shadow-soft-sm scale-[1.02]`
                    : 'bg-cream-100 hover:bg-cream-200 text-ink-700'
                }`}
              >
                <span className="text-xl mb-1">{m.icon}</span>
                <span className="text-xs font-medium text-ink-900">{m.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-cream-200">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-pink-500" />
            <span className="text-xs font-medium text-ink-700">Enerji Seviyesi:</span>
          </div>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map(lvl => (
              <button
                key={lvl}
                onClick={() => handleSaveMood(selectedMood, lvl)}
                className={`w-7 h-7 rounded-xl text-xs font-semibold transition-all ${
                  selectedEnergy >= lvl
                    ? 'bg-lavender-300 text-lavender-900'
                    : 'bg-cream-200 text-ink-400'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Today's Tasks Preview Checklist (With Empathetic Empty State!) */}
      <section className="bg-white p-6 rounded-3xl border border-cream-300 shadow-soft-sm">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-cream-200">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-xl bg-sage-100 text-sage-800">
              <CheckCircle2 className="w-4 h-4" />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-ink-900">Bugünün Görevleri</h2>
              <p className="text-xs text-ink-500">Tıklayarak kolayca tamamla</p>
            </div>
          </div>
          <button
            onClick={() => setCurrentTab('tasks')}
            className="text-xs text-lavender-800 hover:text-lavender-900 font-semibold flex items-center gap-1"
          >
            Tümünü Gör
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {todayTasks.length === 0 ? (
          <div className="text-center py-8 space-y-2">
            <span className="text-3xl block">🌱</span>
            <p className="text-xs font-medium text-ink-800">Henüz görevin yok. Küçük bir adımla başlayabilirsin.</p>
            <p className="text-[11px] text-ink-500 max-w-sm mx-auto">
              Zihnini meşgul eden herhangi bir şeyi listeye eklemek başlangıç için yeterlidir.
            </p>
            <button
              onClick={() => setQuickAddOpen(true)}
              className="mt-2 px-4 py-2 rounded-2xl bg-lavender-200 hover:bg-lavender-300 text-lavender-900 text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              İlk Görevini Ekle
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            {todayTasks.slice(0, 5).map(task => (
              <div
                key={task.id}
                className={`flex items-start gap-3 p-3 rounded-2xl transition-all border ${
                  task.completed
                    ? 'bg-sage-50/50 border-sage-200/60 opacity-80'
                    : 'bg-cream-50 hover:bg-cream-100 border-cream-300'
                }`}
              >
                <button
                  onClick={() => toggleTaskComplete(task.id)}
                  className="mt-0.5 text-sage-600 hover:text-sage-700 transition-transform active:scale-90"
                >
                  {task.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-sage-600 fill-sage-100" />
                  ) : (
                    <Circle className="w-5 h-5 text-ink-400 hover:text-lavender-600" />
                  )}
                </button>

                <div className="flex-1 min-w-0" onClick={() => toggleTaskComplete(task.id)}>
                  <p
                    className={`text-xs font-medium cursor-pointer transition-all ${
                      task.completed ? 'line-through text-ink-400' : 'text-ink-900'
                    }`}
                  >
                    {task.title}
                  </p>
                  {task.subtasks.length > 0 && (
                    <span className="text-[10px] text-ink-400 font-medium">
                      {task.subtasks.filter(st => st.completed).length}/{task.subtasks.length} alt adım
                    </span>
                  )}
                </div>

                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                    task.priority === 'high'
                      ? 'bg-pink-100 text-pink-800'
                      : task.priority === 'medium'
                      ? 'bg-lavender-100 text-lavender-800'
                      : 'bg-cream-300 text-ink-600'
                  }`}
                >
                  {task.priority === 'high' ? 'Önemli' : task.priority === 'medium' ? 'Dengeli' : 'Sakin'}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 5. Scientific Tip & Learning Corner Banner */}
      <InformationalTip
        topic="Göreve Başlama"
        onOpenLearningCorner={() => setCurrentTab('learning')}
      />
    </div>
  );
};
