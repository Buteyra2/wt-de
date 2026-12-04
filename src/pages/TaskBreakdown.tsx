import React, { useState } from 'react';
import {
  GitMerge,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Check,
  Pause,
  Play,
  RotateCcw,
  BookOpen,
  Home,
  Plus,
  Clock,
  Search,
  Filter,
  Layers,
  Edit2,
  Trash2,
  X,
  ChevronRight,
  ListChecks
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import { InformationalTip } from '../components/InformationalTip';
import { ActivityTemplate } from '../types';

export const TaskBreakdown: React.FC = () => {
  const {
    activityTemplates,
    activeTemplateProgress,
    startTemplate,
    toggleTemplateStep,
    pauseTemplate,
    resumeTemplate,
    resetTemplate,
    addCustomTemplate,
    deleteCustomTemplate,
    addTask,
    setCurrentTab,
    playGentleTone,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<string>('all');
  const [customTaskInput, setCustomTaskInput] = useState('');
  const [customTemplateModalOpen, setCustomTemplateModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'single_step' | 'all_steps'>('single_step');

  // New Custom Template Form State
  const [newTmplTitle, setNewTmplTitle] = useState('');
  const [newTmplDesc, setNewTmplDesc] = useState('');
  const [newTmplCategory, setNewTmplCategory] = useState('Kişisel Rutin');
  const [newTmplSteps, setNewTmplSteps] = useState<string[]>(['', '', '']);

  // Groups for easy navigation across 30 categories
  const templateGroups = [
    { id: 'all', label: 'Tümü (30+)' },
    { id: 'home', label: 'Ev & Yaşam (1-5)' },
    { id: 'routine', label: 'Rutinler & Bakım (6-11)' },
    { id: 'study', label: 'Ders & Çalışma (12-18)' },
    { id: 'planning', label: 'Planlama & Zihin (19-24)' },
    { id: 'habits', label: 'Alışkanlık & Gelişim (25-30)' },
  ];

  const matchesGroup = (catId: number, group: string) => {
    if (group === 'all') return true;
    if (group === 'home') return catId >= 1 && catId <= 5;
    if (group === 'routine') return catId >= 6 && catId <= 11;
    if (group === 'study') return catId >= 12 && catId <= 18;
    if (group === 'planning') return catId >= 19 && catId <= 24;
    if (group === 'habits') return catId >= 25 && catId <= 30;
    return true;
  };

  const filteredTemplates = activityTemplates.filter(t => {
    if (!matchesGroup(t.categoryId, selectedGroup)) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        t.title.toLowerCase().includes(q) ||
        t.categoryName.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleStartCustomInput = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTaskInput.trim()) return;

    // Generate custom steps algorithmically
    addCustomTemplate({
      categoryId: 99,
      categoryName: 'Özel Görev',
      title: customTaskInput.trim(),
      description: `"${customTaskInput.trim()}" için adım adım nazik odaklanma rehberi.`,
      estimatedMinutes: 20,
      steps: [
        { id: `st-${Date.now()}-1`, title: 'Masana veya çalışma alanına otur ve 1 yudum su iç.', defaultDurationMins: 1 },
        { id: `st-${Date.now()}-2`, title: `"${customTaskInput.trim()}" için gereken tek bir dosyayı veya eşyayı aç/hazırla.`, defaultDurationMins: 3 },
        { id: `st-${Date.now()}-3`, title: 'İlk 5 dakika boyunca bitirme baskısı olmadan sadece başla.', defaultDurationMins: 5 },
        { id: `st-${Date.now()}-4`, title: 'En kolay parçayı tamamla ve derin bir nefes al.', defaultDurationMins: 7 },
        { id: `st-${Date.now()}-5`, title: 'Kalan kısımları tamamla ve kendine teşekkür et 🌱', defaultDurationMins: 4 },
      ],
    });

    setCustomTaskInput('');
  };

  const handleCreateCustomTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTmplTitle.trim()) return;

    const validSteps = newTmplSteps
      .map(s => s.trim())
      .filter(Boolean)
      .map((s, idx) => ({
        id: `st-custom-${Date.now()}-${idx}`,
        title: s,
        defaultDurationMins: 3,
      }));

    if (validSteps.length === 0) return;

    addCustomTemplate({
      categoryId: 100,
      categoryName: newTmplCategory,
      title: newTmplTitle.trim(),
      description: newTmplDesc.trim() || 'Kullanıcı tarafından oluşturulan özel rutin.',
      estimatedMinutes: validSteps.length * 4,
      steps: validSteps,
    });

    setNewTmplTitle('');
    setNewTmplDesc('');
    setNewTmplSteps(['', '', '']);
    setCustomTemplateModalOpen(false);
  };

  const handleSaveToDailyTasks = () => {
    if (!activeTemplateProgress) return;
    const todayStr = new Date().toISOString().split('T')[0];

    addTask({
      title: activeTemplateProgress.templateTitle,
      category: 'daily',
      priority: 'medium',
      dueDate: todayStr,
      subtasks: activeTemplateProgress.steps.map(s => ({
        id: `st-sync-${s.id}`,
        title: s.title,
        completed: s.completed,
      })),
    });

    setCurrentTab('tasks');
  };

  return (
    <div className="space-y-6 pb-24 max-w-4xl mx-auto">
      {/* 1. Header Banner */}
      <div className="bg-gradient-to-br from-sage-50 via-cream-100 to-lavender-50 p-6 sm:p-8 rounded-4xl border border-sage-200 shadow-soft-sm">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-2xl bg-white/80 text-sage-800 shadow-soft-sm">
            <GitMerge className="w-5 h-5" />
          </span>
          <h1 className="font-serif text-2xl font-semibold text-ink-900">Birlikte Başlayalım</h1>
        </div>
        <p className="text-xs text-ink-600 mt-1 max-w-xl leading-relaxed">
          Gözünde büyüyen veya ertelediğin işleri adım adım, sakin ve uygulanabilir parçalara bölerek başlatıyoruz. 30 hazır aktivite şablonu veya kendi özel görevinle başlayabilirsin 🌿
        </p>

        {/* Quick Task Input Form */}
        <form onSubmit={handleStartCustomInput} className="mt-5 flex gap-2">
          <input
            type="text"
            placeholder="Seni bunaltan görevi yaz (örn: Tez özetini çıkarmak, gardırobu düzenlemek)..."
            value={customTaskInput}
            onChange={(e) => setCustomTaskInput(e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-2xl bg-white border border-sage-200 focus:outline-none focus:ring-2 focus:ring-sage-300 text-xs sm:text-sm text-ink-900 placeholder:text-ink-400 shadow-soft-sm"
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-2xl bg-sage-300 hover:bg-sage-400 text-sage-900 text-xs font-semibold flex items-center gap-1.5 transition-all shadow-soft-sm shrink-0"
          >
            <span>Adımlara Böl</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* 2. Informative Scientific Tip on Executive Load */}
      <InformationalTip
        topic="Böl ve Yönet"
        onOpenLearningCorner={() => setCurrentTab('learning')}
      />

      {/* 3. ACTIVE RUNNING TEMPLATE PROGRESS (If user is currently working on one!) */}
      {activeTemplateProgress && (
        <section className="bg-white p-6 sm:p-8 rounded-4xl border-2 border-lavender-300 shadow-soft-md space-y-6 animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-cream-200">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-sage-500 animate-ping" />
                <span className="text-[11px] font-semibold uppercase text-lavender-800 tracking-wider">
                  Şu Anda İlerliyor
                </span>
              </div>
              <h2 className="text-lg font-bold text-ink-900 mt-0.5">
                {activeTemplateProgress.templateTitle}
              </h2>
            </div>

            {/* View Mode Toggle & Pause controls */}
            <div className="flex items-center gap-2">
              <div className="flex items-center p-1 bg-cream-100 rounded-xl border border-cream-200 text-xs">
                <button
                  onClick={() => setViewMode('single_step')}
                  className={`px-3 py-1 rounded-lg font-medium transition-all ${
                    viewMode === 'single_step'
                      ? 'bg-white text-ink-900 shadow-soft-sm font-semibold'
                      : 'text-ink-500 hover:text-ink-800'
                  }`}
                >
                  Tek Adım
                </button>
                <button
                  onClick={() => setViewMode('all_steps')}
                  className={`px-3 py-1 rounded-lg font-medium transition-all ${
                    viewMode === 'all_steps'
                      ? 'bg-white text-ink-900 shadow-soft-sm font-semibold'
                      : 'text-ink-500 hover:text-ink-800'
                  }`}
                >
                  Tüm Liste
                </button>
              </div>

              {activeTemplateProgress.isPaused ? (
                <button
                  onClick={resumeTemplate}
                  className="px-3 py-1.5 rounded-xl bg-sage-100 hover:bg-sage-200 text-sage-900 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Devam Et
                </button>
              ) : (
                <button
                  onClick={pauseTemplate}
                  className="px-3 py-1.5 rounded-xl bg-cream-200 hover:bg-cream-300 text-ink-800 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <Pause className="w-3.5 h-3.5" />
                  Mola Ver
                </button>
              )}

              <button
                onClick={resetTemplate}
                className="p-1.5 rounded-xl text-ink-400 hover:text-pink-700 hover:bg-pink-50 transition-colors"
                title="Şablonu kapat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Dots progress bar */}
          <div className="flex items-center gap-1.5">
            {activeTemplateProgress.steps.map((step, idx) => (
              <div
                key={step.id}
                className={`h-2 rounded-full transition-all duration-300 ${
                  step.completed
                    ? 'w-6 bg-sage-500'
                    : idx === activeTemplateProgress.currentStepIndex
                    ? 'w-8 bg-lavender-400'
                    : 'w-2 bg-cream-300'
                }`}
                title={`Adım ${idx + 1}: ${step.title}`}
              />
            ))}
          </div>

          {/* SINGLE STEP VIEW (Shows ONLY the current micro-step to prevent overwhelm!) */}
          {viewMode === 'single_step' && (
            <div className="py-6 sm:py-8 px-4 bg-gradient-to-br from-cream-50 to-lavender-50/50 rounded-3xl border border-lavender-200 text-center space-y-4">
              {activeTemplateProgress.currentStepIndex < activeTemplateProgress.steps.length ? (
                <>
                  <span className="text-[11px] font-semibold text-lavender-800 uppercase tracking-widest block">
                    Şu anki tek görevin (Adım {activeTemplateProgress.currentStepIndex + 1} / {activeTemplateProgress.steps.length})
                  </span>
                  <p className="font-serif text-lg sm:text-xl font-medium text-ink-900 max-w-xl mx-auto leading-relaxed">
                    "{activeTemplateProgress.steps[activeTemplateProgress.currentStepIndex].title}"
                  </p>
                  <p className="text-xs text-ink-500 max-w-md mx-auto">
                    Kalan adımları düşünme. Sadece bu küçük adımı bitirip kutucuğa tıkla 🌸
                  </p>

                  <div className="pt-2">
                    <button
                      onClick={() =>
                        toggleTemplateStep(activeTemplateProgress.steps[activeTemplateProgress.currentStepIndex].id)
                      }
                      className="px-8 py-3.5 rounded-full bg-sage-200 hover:bg-sage-300 text-sage-900 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 shadow-soft transition-all active:scale-95"
                    >
                      <Check className="w-4 h-4" />
                      <span>Tamamladım, Sıradakine Geç 🌱</span>
                    </button>
                  </div>
                </>
              ) : (
                /* Celebration if all steps completed! */
                <div className="space-y-3 py-4">
                  <span className="text-4xl block">🎉</span>
                  <h3 className="font-serif text-xl font-bold text-ink-900">
                    Tebrikler! Bütün adımları sabırla tamamladın.
                  </h3>
                  <p className="text-xs text-ink-600 max-w-md mx-auto">
                    Büyük görünen bir görevi küçük parçalarla ertelemeden bitirdin. Kendine nazik olmanın gücü bu.
                  </p>
                  <div className="pt-2 flex justify-center gap-3">
                    <button
                      onClick={resetTemplate}
                      className="px-5 py-2 rounded-2xl bg-lavender-300 hover:bg-lavender-400 text-lavender-900 text-xs font-semibold"
                    >
                      Kapat & Yeni Görev Seç
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ALL STEPS VIEW (Checklist with duration & editability) */}
          {viewMode === 'all_steps' && (
            <div className="space-y-2">
              {activeTemplateProgress.steps.map((st, i) => (
                <div
                  key={st.id}
                  className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                    st.completed
                      ? 'bg-sage-50/70 border-sage-200 text-ink-500'
                      : i === activeTemplateProgress.currentStepIndex
                      ? 'bg-lavender-50/70 border-lavender-300 shadow-soft-sm'
                      : 'bg-cream-50 border-cream-200'
                  }`}
                >
                  <button
                    onClick={() => toggleTemplateStep(st.id)}
                    className="flex items-center gap-3 flex-1 text-left"
                  >
                    <div
                      className={`w-5 h-5 rounded-lg flex items-center justify-center transition-all ${
                        st.completed
                          ? 'bg-sage-500 text-white'
                          : 'border-2 border-ink-300 hover:border-lavender-500'
                      }`}
                    >
                      {st.completed && <Check className="w-3.5 h-3.5" />}
                    </div>
                    <span className={`text-xs font-medium ${st.completed ? 'line-through text-ink-400' : 'text-ink-900'}`}>
                      {i + 1}. {st.title}
                    </span>
                  </button>

                  {st.defaultDurationMins && (
                    <span className="text-[10px] text-ink-400 bg-white/80 px-2 py-0.5 rounded-full border border-cream-300 shrink-0">
                      ~{st.defaultDurationMins} dk
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Action Footer */}
          <div className="flex items-center justify-between pt-2 border-t border-cream-200 text-xs">
            <button
              onClick={handleSaveToDailyTasks}
              className="text-lavender-800 hover:text-lavender-900 font-semibold flex items-center gap-1 hover:underline"
            >
              <span>Tüm Adımları Günlük Görevlerime Aktar</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <span className="text-ink-400 text-[11px]">
              {activeTemplateProgress.steps.filter(s => s.completed).length} / {activeTemplateProgress.steps.length} adım tamamlandı
            </span>
          </div>
        </section>
      )}

      {/* 4. TEMPLATE LIBRARY (30 Categories) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-ink-900 flex items-center gap-2">
              <Layers className="w-4 h-4 text-lavender-700" />
              Aktivite Şablon Kütüphanesi (30 Hazır Kategori)
            </h2>
            <p className="text-xs text-ink-500">İhtiyacın olan alana tıkla ve adım adım başla</p>
          </div>

          <button
            onClick={() => setCustomTemplateModalOpen(true)}
            className="self-start sm:self-auto px-4 py-2 rounded-2xl bg-lavender-200 hover:bg-lavender-300 text-lavender-900 text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-soft-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Kendi Şablonunu Ekle</span>
          </button>
        </div>

        {/* Group Tabs & Search */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto py-1 scrollbar-none">
            {templateGroups.map(grp => (
              <button
                key={grp.id}
                onClick={() => setSelectedGroup(grp.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                  selectedGroup === grp.id
                    ? 'bg-lavender-200 text-lavender-900 font-semibold ring-1 ring-lavender-300 shadow-soft-sm'
                    : 'bg-white text-ink-600 hover:bg-cream-100 border border-cream-200'
                }`}
              >
                {grp.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-60">
            <input
              type="text"
              placeholder="30 şablon içinde ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3.5 py-1.5 rounded-2xl bg-white border border-cream-300 text-xs text-ink-900 focus:outline-none focus:ring-1 focus:ring-lavender-400 placeholder:text-ink-400"
            />
            <Search className="w-4 h-4 text-ink-400 absolute left-3 top-2.5 pointer-events-none" />
          </div>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {filteredTemplates.map(template => (
            <div
              key={template.id}
              className="bg-white p-4 rounded-3xl border border-cream-300 shadow-soft-sm hover:border-lavender-300 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-[10px] mb-1.5">
                  <span className="font-semibold text-lavender-900 bg-lavender-100 px-2 py-0.5 rounded-full">
                    #{template.categoryId} {template.categoryName}
                  </span>
                  {template.estimatedMinutes && (
                    <span className="text-ink-400 flex items-center gap-0.5">
                      <Clock className="w-3 h-3" />
                      {template.estimatedMinutes} dk
                    </span>
                  )}
                </div>

                <h3 className="text-xs font-semibold text-ink-900 group-hover:text-lavender-900 transition-colors">
                  {template.title}
                </h3>
                <p className="text-[11px] text-ink-600 mt-1 line-clamp-2 leading-relaxed">
                  {template.description}
                </p>

                <div className="mt-2 text-[10px] text-ink-400">
                  {template.steps.length} uygulanabilir adım
                </div>
              </div>

              <div className="mt-3 pt-2.5 border-t border-cream-200 flex items-center justify-between">
                <button
                  onClick={() => startTemplate(template.id)}
                  className="w-full py-1.5 px-3 rounded-xl bg-cream-100 hover:bg-lavender-200 text-ink-900 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Play className="w-3 h-3 fill-current text-lavender-800" />
                  <span>Birlikte Başla</span>
                </button>

                {template.isCustom && (
                  <button
                    onClick={() => deleteCustomTemplate(template.id)}
                    className="p-1.5 text-ink-300 hover:text-pink-700 ml-1.5"
                    title="Özel şablonu sil"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Custom Template Creation Modal */}
      {customTemplateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-ink-900/30 backdrop-blur-sm"
            onClick={() => setCustomTemplateModalOpen(false)}
          />
          <div className="relative w-full max-w-md bg-cream-50 rounded-4xl p-6 shadow-soft-lg border border-lavender-200 z-10 animate-in fade-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-cream-300">
              <h3 className="text-sm font-semibold text-ink-900">Kendi Şablonunu Oluştur</h3>
              <button
                onClick={() => setCustomTemplateModalOpen(false)}
                className="p-1 rounded-full text-ink-400 hover:text-ink-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateCustomTemplate} className="space-y-3.5">
              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">Şablon Başlığı</label>
                <input
                  type="text"
                  placeholder="örn: Tez Bölümü Yazma Rutini"
                  value={newTmplTitle}
                  onChange={(e) => setNewTmplTitle(e.target.value)}
                  required
                  autoFocus
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-lavender-200 text-xs text-ink-900"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">Kategori Adı</label>
                <input
                  type="text"
                  placeholder="örn: Akademik, Atölye, Bahçe..."
                  value={newTmplCategory}
                  onChange={(e) => setNewTmplCategory(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-cream-300 text-xs text-ink-900"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">Kısa Açıklama</label>
                <textarea
                  rows={2}
                  placeholder="Bu şablon ne amaçla ve nasıl uygulanacak?"
                  value={newTmplDesc}
                  onChange={(e) => setNewTmplDesc(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-cream-300 text-xs text-ink-900"
                />
              </div>

              {/* Steps inputs */}
              <div className="space-y-2">
                <label className="block text-xs font-medium text-ink-700">Mikro Adımlar</label>
                {newTmplSteps.map((step, idx) => (
                  <div key={idx} className="flex gap-2">
                    <span className="text-xs font-semibold text-ink-400 py-2 w-4">{idx + 1}.</span>
                    <input
                      type="text"
                      placeholder={`Adım ${idx + 1}...`}
                      value={step}
                      onChange={(e) => {
                        const copy = [...newTmplSteps];
                        copy[idx] = e.target.value;
                        setNewTmplSteps(copy);
                      }}
                      className="flex-1 px-3 py-1.5 rounded-xl bg-white border border-cream-300 text-xs text-ink-900"
                    />
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => setNewTmplSteps([...newTmplSteps, ''])}
                  className="text-xs text-lavender-800 hover:underline font-medium inline-flex items-center gap-1 mt-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  + Bir adım daha ekle
                </button>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-cream-200">
                <button
                  type="button"
                  onClick={() => setCustomTemplateModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs text-ink-600 hover:bg-cream-200"
                >
                  Vazgeç
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-lavender-300 hover:bg-lavender-400 text-lavender-900 shadow-soft-sm"
                >
                  Şablonu Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
