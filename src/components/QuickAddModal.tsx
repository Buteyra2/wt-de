import React, { useState } from 'react';
import { X, CheckSquare, Sparkles, Feather, Calendar, Clock, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TaskCategory, TaskPriority } from '../types';

export const QuickAddModal: React.FC = () => {
  const { quickAddOpen, setQuickAddOpen, addTask, addBrainDumpItem, addHabit } = useApp();
  const [mode, setMode] = useState<'task' | 'thought' | 'habit'>('task');

  // Task form state
  const [taskTitle, setTaskTitle] = useState('');
  const [taskCategory, setTaskCategory] = useState<TaskCategory>('daily');
  const [taskPriority, setTaskPriority] = useState<TaskPriority>('medium');
  const [taskDueDate, setTaskDueDate] = useState(new Date().toISOString().split('T')[0]);
  const [subtasks, setSubtasks] = useState<string[]>([]);
  const [subtaskInput, setSubtaskInput] = useState('');

  // Thought form state
  const [thoughtContent, setThoughtContent] = useState('');
  const [thoughtCategory, setThoughtCategory] = useState<'idea' | 'todo' | 'thought' | 'reminder'>('thought');

  // Habit form state
  const [habitTitle, setHabitTitle] = useState('');
  const [habitCategory, setHabitCategory] = useState('Günün Rutini');

  if (!quickAddOpen) return null;

  const handleAddSubtask = () => {
    if (subtaskInput.trim()) {
      setSubtasks([...subtasks, subtaskInput.trim()]);
      setSubtaskInput('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (mode === 'task') {
      if (!taskTitle.trim()) return;
      addTask({
        title: taskTitle.trim(),
        category: taskCategory,
        priority: taskPriority,
        dueDate: taskDueDate,
        recurring: 'none',
        subtasks: subtasks.map((st, i) => ({
          id: `st-${Date.now()}-${i}`,
          title: st,
          completed: false,
        })),
      });
      setTaskTitle('');
      setSubtasks([]);
    } else if (mode === 'thought') {
      if (!thoughtContent.trim()) return;
      addBrainDumpItem(thoughtContent.trim(), thoughtCategory);
      setThoughtContent('');
    } else if (mode === 'habit') {
      if (!habitTitle.trim()) return;
      addHabit({
        title: habitTitle.trim(),
        category: habitCategory,
        frequency: 'daily',
        icon: 'Sparkles',
        color: '#EAE5F5',
      });
      setHabitTitle('');
    }

    setQuickAddOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-ink-900/30 backdrop-blur-sm transition-opacity"
        onClick={() => setQuickAddOpen(false)}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-lg bg-cream-50 rounded-3xl p-6 shadow-soft-lg border border-lavender-200 z-10 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-cream-300">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-lavender-200 text-lavender-900">
              <Sparkles className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-base font-semibold text-ink-900">Hızlı Ekleme</h2>
              <p className="text-xs text-ink-500">Zihnini boşalt, gününü planla</p>
            </div>
          </div>
          <button
            onClick={() => setQuickAddOpen(false)}
            className="p-1.5 rounded-full text-ink-400 hover:text-ink-700 hover:bg-cream-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="grid grid-cols-3 gap-1.5 p-1 bg-cream-200 rounded-2xl mb-5">
          <button
            type="button"
            onClick={() => setMode('task')}
            className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-medium transition-all ${
              mode === 'task'
                ? 'bg-white text-ink-900 shadow-soft-sm font-semibold'
                : 'text-ink-600 hover:text-ink-900'
            }`}
          >
            <CheckSquare className="w-3.5 h-3.5" />
            Görev
          </button>
          <button
            type="button"
            onClick={() => setMode('thought')}
            className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-medium transition-all ${
              mode === 'thought'
                ? 'bg-white text-ink-900 shadow-soft-sm font-semibold'
                : 'text-ink-600 hover:text-ink-900'
            }`}
          >
            <Feather className="w-3.5 h-3.5" />
            Zihin Dökümü
          </button>
          <button
            type="button"
            onClick={() => setMode('habit')}
            className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-medium transition-all ${
              mode === 'habit'
                ? 'bg-white text-ink-900 shadow-soft-sm font-semibold'
                : 'text-ink-600 hover:text-ink-900'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            Alışkanlık
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'task' && (
            <>
              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">
                  Ne yapmak istiyorsun?
                </label>
                <input
                  type="text"
                  placeholder="örn: Biyoloji notlarını 20 dakika incele"
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  autoFocus
                  required
                  className="w-full px-4 py-2.5 rounded-2xl bg-white border border-lavender-200 focus:outline-none focus:ring-2 focus:ring-lavender-400 text-sm text-ink-900 placeholder:text-ink-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-ink-700 mb-1">Kategori</label>
                  <select
                    value={taskCategory}
                    onChange={(e) => setTaskCategory(e.target.value as TaskCategory)}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-lavender-200 text-xs text-ink-800 focus:outline-none focus:ring-2 focus:ring-lavender-400"
                  >
                    <option value="daily">Günlük Yaşam</option>
                    <option value="study">Dersler</option>
                    <option value="personal">Kişisel</option>
                    <option value="habits">Alışkanlıklar</option>
                    <option value="other">Diğer</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-ink-700 mb-1">Öncelik Seviyesi</label>
                  <select
                    value={taskPriority}
                    onChange={(e) => setTaskPriority(e.target.value as TaskPriority)}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-lavender-200 text-xs text-ink-800 focus:outline-none focus:ring-2 focus:ring-lavender-400"
                  >
                    <option value="low">Sakin / Düşük</option>
                    <option value="medium">Dengeli / Orta</option>
                    <option value="high">Önemli / Yüksek</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">Hedef Tarih</label>
                <div className="relative">
                  <input
                    type="date"
                    value={taskDueDate}
                    onChange={(e) => setTaskDueDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-lavender-200 text-xs text-ink-800 focus:outline-none focus:ring-2 focus:ring-lavender-400"
                  />
                  <Calendar className="w-3.5 h-3.5 text-ink-400 absolute right-3 top-3 pointer-events-none" />
                </div>
              </div>

              {/* Subtasks input */}
              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">
                  Alt Adımlar (ADHD için görevi ufak parçalara bölmek kolaylaştırır)
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    placeholder="örn: Masayı hazırla..."
                    value={subtaskInput}
                    onChange={(e) => setSubtaskInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddSubtask();
                      }
                    }}
                    className="flex-1 px-3 py-1.5 rounded-xl bg-white border border-cream-400 text-xs text-ink-900 focus:outline-none focus:ring-2 focus:ring-lavender-400"
                  />
                  <button
                    type="button"
                    onClick={handleAddSubtask}
                    className="px-3 py-1.5 bg-lavender-200 hover:bg-lavender-300 text-lavender-900 rounded-xl text-xs font-medium transition-colors"
                  >
                    Ekle
                  </button>
                </div>

                {subtasks.length > 0 && (
                  <div className="space-y-1.5 max-h-28 overflow-y-auto pr-1">
                    {subtasks.map((st, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-cream-200 text-xs text-ink-800"
                      >
                        <span className="truncate">• {st}</span>
                        <button
                          type="button"
                          onClick={() => setSubtasks(subtasks.filter((_, idx) => idx !== i))}
                          className="text-ink-400 hover:text-pink-700 ml-2"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {mode === 'thought' && (
            <>
              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">
                  Aklından geçen ne var? (Unutmadan buraya bırak)
                </label>
                <textarea
                  rows={4}
                  placeholder="Aklına gelen bir fikir, unutulmaması gereken küçük bir detay veya rahatlatıcı bir düşünce..."
                  value={thoughtContent}
                  onChange={(e) => setThoughtContent(e.target.value)}
                  autoFocus
                  required
                  className="w-full px-4 py-3 rounded-2xl bg-white border border-lavender-200 focus:outline-none focus:ring-2 focus:ring-lavender-400 text-sm text-ink-900 placeholder:text-ink-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">Tür</label>
                <div className="grid grid-cols-4 gap-1.5">
                  {[
                    { id: 'thought', label: 'Düşünce' },
                    { id: 'idea', label: 'Fikir' },
                    { id: 'todo', label: 'Yapılacak' },
                    { id: 'reminder', label: 'Hatırlatıcı' },
                  ].map(t => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setThoughtCategory(t.id as any)}
                      className={`py-1.5 rounded-xl text-xs font-medium border text-center transition-all ${
                        thoughtCategory === t.id
                          ? 'bg-lavender-200 border-lavender-400 text-lavender-900 font-semibold'
                          : 'bg-white border-cream-300 text-ink-600 hover:bg-cream-100'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {mode === 'habit' && (
            <>
              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">
                  Yeni Alışkanlık Adı
                </label>
                <input
                  type="text"
                  placeholder="örn: Sabahları 1 bardak ılık su içmek"
                  value={habitTitle}
                  onChange={(e) => setHabitTitle(e.target.value)}
                  autoFocus
                  required
                  className="w-full px-4 py-2.5 rounded-2xl bg-white border border-lavender-200 focus:outline-none focus:ring-2 focus:ring-lavender-400 text-sm text-ink-900 placeholder:text-ink-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">Alan</label>
                <input
                  type="text"
                  placeholder="örn: Sağlık, Zihin, Beden"
                  value={habitCategory}
                  onChange={(e) => setHabitCategory(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl bg-white border border-cream-300 text-xs text-ink-800 focus:outline-none focus:ring-2 focus:ring-lavender-400"
                />
              </div>
            </>
          )}

          {/* Submit button */}
          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setQuickAddOpen(false)}
              className="px-4 py-2 rounded-2xl text-xs font-medium text-ink-600 hover:bg-cream-200 transition-colors"
            >
              Vazgeç
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-2xl text-xs font-semibold bg-lavender-300 hover:bg-lavender-400 text-lavender-900 transition-colors shadow-soft-sm flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              Nazikçe Kaydet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

