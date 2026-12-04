import React, { useState } from 'react';
import {
  CheckSquare,
  Square,
  CheckCircle2,
  Circle,
  Plus,
  Calendar,
  Filter,
  MoreVertical,
  ChevronDown,
  ChevronRight,
  Trash2,
  Edit2,
  ArrowRight,
  Sparkles,
  Layers,
  Clock,
  Repeat,
  Check,
  X
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Task, TaskCategory, TaskPriority } from '../types';

export const Tasks: React.FC = () => {
  const {
    tasks,
    addTask,
    updateTask,
    toggleTaskComplete,
    deleteTask,
    moveTaskDate,
    toggleSubtask,
    addSubtask,
    deleteSubtask,
    setQuickAddOpen,
  } = useApp();

  const todayStr = new Date().toISOString().split('T')[0];
  const tomorrowStr = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  // Views & Filters: Günlük, Haftalık, Aylık, Tümü
  const [activeTab, setActiveTab] = useState<'today' | 'upcoming' | 'weekly' | 'monthly' | 'all'>('today');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showCompleted, setShowCompleted] = useState<boolean>(true);
  const [expandedTaskIds, setExpandedTaskIds] = useState<Record<string, boolean>>({});

  // Subtask quick input states
  const [newSubtaskInputs, setNewSubtaskInputs] = useState<Record<string, string>>({});

  // Edit task modal
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const categories: { id: TaskCategory | 'all'; label: string; bg: string; text: string }[] = [
    { id: 'all', label: 'Tümü', bg: 'bg-lavender-100', text: 'text-lavender-900' },
    { id: 'daily', label: 'Günlük Yaşam', bg: 'bg-cream-300', text: 'text-ink-800' },
    { id: 'study', label: 'Dersler', bg: 'bg-softblue-100', text: 'text-softblue-800' },
    { id: 'personal', label: 'Kişisel', bg: 'bg-pink-100', text: 'text-pink-800' },
    { id: 'habits', label: 'Alışkanlıklar', bg: 'bg-sage-100', text: 'text-sage-800' },
    { id: 'other', label: 'Diğer', bg: 'bg-cream-200', text: 'text-ink-600' },
  ];

  // Filter tasks based on activeTab
  const filteredTasks = tasks.filter(task => {
    // Category match
    if (selectedCategory !== 'all' && task.category !== selectedCategory) {
      return false;
    }

    if (activeTab === 'today') {
      return task.dueDate === todayStr;
    }
    if (activeTab === 'upcoming') {
      return task.dueDate > todayStr;
    }
    return true; // 'weekly', 'monthly' and 'all'
  });

  const pendingTasks = filteredTasks.filter(t => !t.completed);
  const completedTasks = filteredTasks.filter(t => t.completed);

  const toggleExpand = (taskId: string) => {
    setExpandedTaskIds(prev => ({ ...prev, [taskId]: !prev[taskId] }));
  };

  const handleAddSubtask = (taskId: string) => {
    const val = newSubtaskInputs[taskId]?.trim();
    if (val) {
      addSubtask(taskId, val);
      setNewSubtaskInputs(prev => ({ ...prev, [taskId]: '' }));
    }
  };

  // Weekly Overview Data (7 days)
  const next7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const dateStr = d.toISOString().split('T')[0];
    const dayName = d.toLocaleDateString('tr-TR', { weekday: 'short' });
    const dayNum = d.getDate();
    const dayTasks = tasks.filter(t => t.dueDate === dateStr);
    return { dateStr, dayName, dayNum, dayTasks };
  });

  // Monthly Overview Data (30 days)
  const next30Days = Array.from({ length: 30 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const dateStr = d.toISOString().split('T')[0];
    const dayName = d.toLocaleDateString('tr-TR', { weekday: 'narrow' });
    const dayNum = d.getDate();
    const dayTasks = tasks.filter(t => t.dueDate === dateStr);
    return { dateStr, dayName, dayNum, dayTasks };
  });

  return (
    <div className="space-y-6 pb-24 max-w-4xl mx-auto">
      {/* 1. Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-4xl border border-cream-300 shadow-soft-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-sage-100 text-sage-800">
              <CheckSquare className="w-5 h-5" />
            </span>
            <h1 className="font-serif text-2xl font-semibold text-ink-900">Günlük Görevlerim</h1>
          </div>
          <p className="text-xs text-ink-500 mt-1">
            Zihnini hafiflet, adım adım ilerle. Küçük adımlar büyük sonuçlar getirir.
          </p>
        </div>

        <button
          onClick={() => setQuickAddOpen(true)}
          className="self-start sm:self-auto px-4 py-2.5 rounded-2xl bg-lavender-300 hover:bg-lavender-400 text-lavender-900 text-xs font-semibold flex items-center gap-2 shadow-soft-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Yeni Görev</span>
        </button>
      </div>

      {/* 2. Main Navigation Tabs: Bugün / Yaklaşan / Haftalık / Aylık / Tümü */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-1 p-1 bg-cream-100 rounded-2xl border border-cream-300">
          {[
            { id: 'today', label: 'Bugün' },
            { id: 'upcoming', label: 'Gelecek' },
            { id: 'weekly', label: 'Haftalık' },
            { id: 'monthly', label: 'Aylık' },
            { id: 'all', label: 'Tüm Görevler' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-ink-900 font-semibold shadow-soft-sm'
                  : 'text-ink-600 hover:text-ink-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-1 overflow-x-auto py-1 scrollbar-none">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-lavender-200 text-lavender-900 font-semibold ring-1 ring-lavender-300'
                  : 'bg-white text-ink-600 hover:bg-cream-100 border border-cream-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Conditional Views */}
      {activeTab === 'weekly' ? (
        /* Weekly Overview (7 Days) */
        <section className="bg-white p-5 rounded-4xl border border-cream-300 shadow-soft-sm space-y-4">
          <h2 className="text-sm font-semibold text-ink-900 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-lavender-700" />
            7 Günlük Görev Dağılımı
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-7 gap-2">
            {next7Days.map(day => (
              <div
                key={day.dateStr}
                className={`p-3 rounded-2xl border transition-all ${
                  day.dateStr === todayStr
                    ? 'bg-lavender-50 border-lavender-300 ring-1 ring-lavender-400'
                    : 'bg-cream-50 border-cream-200'
                }`}
              >
                <div className="text-center pb-2 border-b border-cream-300">
                  <p className="text-[10px] font-semibold uppercase text-ink-500">{day.dayName}</p>
                  <p className="text-sm font-bold text-ink-900">{day.dayNum}</p>
                </div>
                <div className="mt-2 space-y-1.5 min-h-16">
                  {day.dayTasks.length === 0 ? (
                    <span className="text-[10px] text-ink-400 italic block text-center mt-3">Görev yok</span>
                  ) : (
                    day.dayTasks.map(t => (
                      <div
                        key={t.id}
                        onClick={() => toggleTaskComplete(t.id)}
                        className={`p-1.5 rounded-lg text-[10px] font-medium cursor-pointer transition-all line-clamp-2 ${
                          t.completed
                            ? 'bg-sage-100/70 text-sage-800 line-through'
                            : 'bg-white text-ink-800 shadow-soft-sm border border-cream-200'
                        }`}
                        title={t.title}
                      >
                        {t.title}
                      </div>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : activeTab === 'monthly' ? (
        /* Monthly Overview (30 Days) */
        <section className="bg-white p-5 rounded-4xl border border-cream-300 shadow-soft-sm space-y-4">
          <h2 className="text-sm font-semibold text-ink-900 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-lavender-700" />
            Aylık Görev Takvimi (30 Gün)
          </h2>
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
            {next30Days.map(day => (
              <div
                key={day.dateStr}
                className={`p-2 rounded-2xl border text-center transition-all ${
                  day.dateStr === todayStr
                    ? 'bg-lavender-100 border-lavender-300 ring-1 ring-lavender-400 font-bold'
                    : 'bg-cream-50 border-cream-200'
                }`}
              >
                <span className="text-[9px] text-ink-400 block">{day.dayName}</span>
                <span className="text-xs text-ink-900 font-semibold">{day.dayNum}</span>
                <div className="mt-1">
                  {day.dayTasks.length > 0 ? (
                    <span className="text-[9px] bg-sage-200 text-sage-900 font-bold px-1.5 py-0.5 rounded-full inline-block">
                      {day.dayTasks.length}
                    </span>
                  ) : (
                    <span className="text-[9px] text-ink-300">-</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : (
        /* Regular Task List with Pending and Completed sections */
        <div className="space-y-4">
          {/* Daily Progress Ribbon */}
          {activeTab === 'today' && filteredTasks.length > 0 && (
            <div className="bg-cream-100 p-4 rounded-2xl border border-cream-300 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-ink-800">Bugünkü Ritim:</span>
                <span className="text-xs text-ink-600">
                  {completedTasks.length} / {filteredTasks.length} Tamamlandı
                </span>
              </div>
              <div className="w-32 bg-cream-300 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-sage-500 h-2 rounded-full transition-all duration-500"
                  style={{
                    width: `${
                      filteredTasks.length > 0
                        ? (completedTasks.length / filteredTasks.length) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          )}

          {/* Pending Tasks Section */}
          <div className="space-y-2.5">
            {pendingTasks.length === 0 ? (
              <div className="bg-white p-8 rounded-4xl border border-cream-300 text-center shadow-soft-sm space-y-2">
                <span className="text-3xl block">🌿</span>
                <h3 className="text-sm font-semibold text-ink-900">
                  {activeTab === 'today' ? 'Henüz görevin yok. Küçük bir adımla başlayabilirsin.' : 'Bu görünümde bekleyen görev yok.'}
                </h3>
                <p className="text-xs text-ink-500 max-w-sm mx-auto">
                  Bugün için kafanı hafifletmek adına ilk görevini listeye ekleyebilirsin.
                </p>
                <button
                  onClick={() => setQuickAddOpen(true)}
                  className="mt-3 px-4 py-2 rounded-2xl bg-lavender-200 hover:bg-lavender-300 text-lavender-900 text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Görev Ekle
                </button>
              </div>
            ) : (
              pendingTasks.map(task => {
                const isExpanded = Boolean(expandedTaskIds[task.id]);
                const completedSubtasksCount = task.subtasks.filter(st => st.completed).length;

                return (
                  <div
                    key={task.id}
                    className="bg-white p-4 rounded-3xl border border-cream-300 shadow-soft-sm hover:border-lavender-300 transition-all group"
                  >
                    <div className="flex items-start gap-3">
                      {/* Checkbox */}
                      <button
                        onClick={() => toggleTaskComplete(task.id)}
                        className="mt-0.5 text-ink-400 hover:text-sage-600 transition-transform active:scale-90"
                      >
                        <Circle className="w-5 h-5 text-ink-300 hover:text-sage-600" />
                      </button>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p
                            onClick={() => toggleTaskComplete(task.id)}
                            className="text-xs sm:text-sm font-medium text-ink-900 cursor-pointer hover:text-lavender-900"
                          >
                            {task.title}
                          </p>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {/* Priority tag */}
                            <span
                              className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                                task.priority === 'high'
                                  ? 'bg-pink-100 text-pink-800'
                                  : task.priority === 'medium'
                                  ? 'bg-lavender-100 text-lavender-800'
                                  : 'bg-cream-200 text-ink-600'
                              }`}
                            >
                              {task.priority === 'high' ? 'Önemli' : task.priority === 'medium' ? 'Dengeli' : 'Sakin'}
                            </span>

                            {/* Actions popup / buttons */}
                            <button
                              onClick={() => setEditingTask(task)}
                              className="p-1 rounded-lg text-ink-400 hover:text-ink-700 hover:bg-cream-100"
                              title="Düzenle"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => deleteTask(task.id)}
                              className="p-1 rounded-lg text-ink-400 hover:text-pink-700 hover:bg-pink-50"
                              title="Sil"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {task.description && (
                          <p className="text-xs text-ink-500 mt-1 leading-relaxed">
                            {task.description}
                          </p>
                        )}

                        {/* Metadata row */}
                        <div className="flex items-center flex-wrap gap-3 mt-2 text-[11px] text-ink-500">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-ink-400" />
                            {task.dueDate === todayStr ? 'Bugün' : task.dueDate}
                          </span>

                          {task.dueTime && (
                            <span className="flex items-center gap-1 text-softblue-800 font-medium">
                              <Clock className="w-3 h-3" />
                              {task.dueTime}
                            </span>
                          )}

                          {task.recurring && task.recurring !== 'none' && (
                            <span className="flex items-center gap-1 text-lavender-800">
                              <Repeat className="w-3 h-3" />
                              {task.recurring === 'daily' ? 'Her gün' : 'Haftalık'}
                            </span>
                          )}

                          {/* Move to Tomorrow shortcut (Tamamlanmayan görevleri sonraki güne aktarma) */}
                          {task.dueDate === todayStr && (
                            <button
                              onClick={() => moveTaskDate(task.id, tomorrowStr)}
                              className="text-[11px] text-softblue-700 hover:text-softblue-900 font-medium hover:underline flex items-center gap-0.5"
                            >
                              <span>Yarına ertele</span>
                              <ArrowRight className="w-2.5 h-2.5" />
                            </button>
                          )}

                          {/* Subtasks expander trigger */}
                          <button
                            onClick={() => toggleExpand(task.id)}
                            className="text-[11px] font-medium text-lavender-800 hover:underline flex items-center gap-1 ml-auto"
                          >
                            <span>
                              {task.subtasks.length > 0
                                ? `${completedSubtasksCount}/${task.subtasks.length} Alt Adım`
                                : '+ Alt Adım Ekle'}
                            </span>
                            {isExpanded ? (
                              <ChevronDown className="w-3 h-3" />
                            ) : (
                              <ChevronRight className="w-3 h-3" />
                            )}
                          </button>
                        </div>

                        {/* Collapsible Subtasks Section */}
                        {isExpanded && (
                          <div className="mt-3 pt-3 border-t border-cream-200 space-y-2">
                            {task.subtasks.map(st => (
                              <div
                                key={st.id}
                                className="flex items-center justify-between gap-2 p-2 rounded-xl bg-cream-100 text-xs text-ink-800"
                              >
                                <button
                                  onClick={() => toggleSubtask(task.id, st.id)}
                                  className="flex items-center gap-2 flex-1 text-left"
                                >
                                  {st.completed ? (
                                    <CheckCircle2 className="w-4 h-4 text-sage-600 fill-sage-100 shrink-0" />
                                  ) : (
                                    <Circle className="w-4 h-4 text-ink-400 hover:text-sage-600 shrink-0" />
                                  )}
                                  <span className={st.completed ? 'line-through text-ink-400' : 'text-ink-900'}>
                                    {st.title}
                                  </span>
                                </button>
                                <button
                                  onClick={() => deleteSubtask(task.id, st.id)}
                                  className="text-ink-400 hover:text-pink-700 p-0.5"
                                  title="Alt adımı kaldır"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </div>
                            ))}

                            {/* Add new subtask input */}
                            <div className="flex gap-2 pt-1">
                              <input
                                type="text"
                                placeholder="Küçük bir alt adım yaz..."
                                value={newSubtaskInputs[task.id] || ''}
                                onChange={(e) =>
                                  setNewSubtaskInputs(prev => ({ ...prev, [task.id]: e.target.value }))
                                }
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    e.preventDefault();
                                    handleAddSubtask(task.id);
                                  }
                                }}
                                className="flex-1 px-3 py-1.5 rounded-xl bg-cream-50 border border-cream-300 text-xs text-ink-800 focus:outline-none focus:ring-1 focus:ring-lavender-400"
                              />
                              <button
                                onClick={() => handleAddSubtask(task.id)}
                                className="px-3 py-1.5 rounded-xl bg-lavender-200 hover:bg-lavender-300 text-lavender-900 text-xs font-medium"
                              >
                                Ekle
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Collapsible Completed Tasks History */}
          {completedTasks.length > 0 && (
            <div className="pt-4">
              <button
                onClick={() => setShowCompleted(!showCompleted)}
                className="flex items-center gap-2 text-xs font-semibold text-ink-500 hover:text-ink-800 mb-3"
              >
                <span>Tamamlanan Görev Geçmişi ({completedTasks.length})</span>
                {showCompleted ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
              </button>

              {showCompleted && (
                <div className="space-y-2 opacity-85">
                  {completedTasks.map(task => (
                    <div
                      key={task.id}
                      className="bg-cream-50 p-3.5 rounded-2xl border border-cream-300 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <button
                          onClick={() => toggleTaskComplete(task.id)}
                          className="text-sage-600 hover:text-sage-700"
                          title="Geri al"
                        >
                          <CheckCircle2 className="w-5 h-5 text-sage-600 fill-sage-100" />
                        </button>
                        <div className="truncate">
                          <p className="text-xs font-medium line-through text-ink-400 truncate">
                            {task.title}
                          </p>
                          <span className="text-[10px] text-sage-700">Tamamlandı ✨</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => deleteTask(task.id)}
                          className="p-1 rounded-lg text-ink-400 hover:text-pink-700"
                          title="Sil"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 4. Edit Task Modal */}
      {editingTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-ink-900/30 backdrop-blur-sm"
            onClick={() => setEditingTask(null)}
          />
          <div className="relative w-full max-w-md bg-cream-50 rounded-4xl p-6 shadow-soft-lg border border-lavender-200 z-10 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-cream-300">
              <h3 className="text-sm font-semibold text-ink-900">Görevi Düzenle</h3>
              <button
                onClick={() => setEditingTask(null)}
                className="p-1 rounded-full text-ink-400 hover:text-ink-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">Görev Başlığı</label>
                <input
                  type="text"
                  value={editingTask.title}
                  onChange={(e) => setEditingTask({ ...editingTask, title: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-lavender-200 text-xs text-ink-900"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">Açıklama / Not</label>
                <textarea
                  rows={2}
                  value={editingTask.description || ''}
                  onChange={(e) => setEditingTask({ ...editingTask, description: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-lavender-200 text-xs text-ink-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-ink-700 mb-1">Kategori</label>
                  <select
                    value={editingTask.category}
                    onChange={(e) => setEditingTask({ ...editingTask, category: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-lavender-200 text-xs text-ink-800"
                  >
                    <option value="daily">Günlük Yaşam</option>
                    <option value="study">Dersler</option>
                    <option value="personal">Kişisel</option>
                    <option value="habits">Alışkanlıklar</option>
                    <option value="other">Diğer</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-ink-700 mb-1">Öncelik</label>
                  <select
                    value={editingTask.priority}
                    onChange={(e) => setEditingTask({ ...editingTask, priority: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-lavender-200 text-xs text-ink-800"
                  >
                    <option value="low">Sakin / Düşük</option>
                    <option value="medium">Dengeli / Orta</option>
                    <option value="high">Önemli / Yüksek</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-ink-700 mb-1">Tarih</label>
                  <input
                    type="date"
                    value={editingTask.dueDate}
                    onChange={(e) => setEditingTask({ ...editingTask, dueDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-lavender-200 text-xs text-ink-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-ink-700 mb-1">Saat (İsteğe bağlı)</label>
                  <input
                    type="time"
                    value={editingTask.dueTime || ''}
                    onChange={(e) => setEditingTask({ ...editingTask, dueTime: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-lavender-200 text-xs text-ink-800"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingTask(null)}
                  className="px-4 py-2 rounded-xl text-xs text-ink-600 hover:bg-cream-200"
                >
                  İptal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateTask(editingTask.id, editingTask);
                    setEditingTask(null);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-lavender-300 hover:bg-lavender-400 text-lavender-900"
                >
                  Kaydet
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
