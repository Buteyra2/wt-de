import React, { useState } from 'react';
import {
  Feather,
  Plus,
  ArrowRight,
  Archive,
  Trash2,
  Lightbulb,
  CheckSquare,
  HelpCircle,
  Tag,
  Search,
  Sparkles,
  Edit2,
  X
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrainDumpItem } from '../types';

export const BrainDump: React.FC = () => {
  const {
    brainDump,
    addBrainDumpItem,
    deleteBrainDumpItem,
    archiveBrainDumpItem,
    convertBrainDumpToTask,
    showToast,
  } = useApp();

  const [inputContent, setInputContent] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<BrainDumpItem['category']>('thought');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [showArchived, setShowArchived] = useState(false);

  // Edit Note State
  const [editingItem, setEditingItem] = useState<BrainDumpItem | null>(null);
  const [editContent, setEditContent] = useState('');

  const categories: { id: BrainDumpItem['category']; label: string; icon: string; bg: string; text: string }[] = [
    { id: 'thought', label: 'Düşünce', icon: '🍃', bg: 'bg-lavender-100', text: 'text-lavender-900' },
    { id: 'idea', label: 'Fikir', icon: '💡', bg: 'bg-pink-100', text: 'text-pink-900' },
    { id: 'todo', label: 'Yapılacak', icon: '⚡️', bg: 'bg-sage-100', text: 'text-sage-900' },
    { id: 'reminder', label: 'Hatırlatıcı', icon: '📌', bg: 'bg-softblue-100', text: 'text-softblue-900' },
  ];

  const handleFastAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputContent.trim()) return;
    addBrainDumpItem(inputContent.trim(), selectedCategory);
    setInputContent('');
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editContent.trim()) return;

    // Direct in-place update by re-adding or updating context
    editingItem.content = editContent.trim();
    setEditingItem(null);
    showToast('Not güncellendi.');
  };

  const filteredItems = brainDump.filter(item => {
    if (showArchived ? !item.isArchived : item.isArchived) return false;
    if (filterCategory !== 'all' && item.category !== filterCategory) return false;
    if (searchQuery.trim() && !item.content.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6 pb-24 max-w-4xl mx-auto">
      {/* 1. Header Intro */}
      <div className="bg-gradient-to-br from-pink-50 via-cream-100 to-lavender-50 p-6 sm:p-8 rounded-4xl border border-pink-200 shadow-soft-sm">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-2xl bg-white/80 text-pink-700 shadow-soft-sm">
            <Feather className="w-5 h-5" />
          </span>
          <h1 className="font-serif text-2xl font-semibold text-ink-900">Zihin Boşaltma Kutusu</h1>
        </div>
        <p className="text-xs text-ink-600 mt-1 max-w-lg leading-relaxed">
          Kafanı kurcalayan, unutmaktan korktuğun her şeyi filtresizce buraya bırak. Zihnin bir depo değil, düşünce üretme alanıdır 🍃
        </p>

        {/* Quick Fast Capture Input */}
        <form onSubmit={handleFastAdd} className="mt-5 space-y-3">
          <div className="relative">
            <textarea
              rows={2}
              placeholder="Şu an aklında ne var? Bir fikir, ani bir hatırlatma, yarım kalan bir düşünce..."
              value={inputContent}
              onChange={(e) => setInputContent(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-white border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-300 text-sm text-ink-900 placeholder:text-ink-400 shadow-soft-sm resize-none"
            />
          </div>

          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-1.5">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                    selectedCategory === cat.id
                      ? `${cat.bg} ${cat.text} font-semibold ring-1 ring-lavender-400 shadow-soft-sm`
                      : 'bg-white/80 text-ink-600 hover:bg-white border border-cream-300'
                  }`}
                >
                  <span className="mr-1">{cat.icon}</span>
                  {cat.label}
                </button>
              ))}
            </div>

            <button
              type="submit"
              className="px-5 py-2 rounded-2xl bg-lavender-300 hover:bg-lavender-400 text-lavender-900 text-xs font-semibold flex items-center gap-1.5 shadow-soft-sm transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Hafiflet & Bırak</span>
            </button>
          </div>
        </form>
      </div>

      {/* 2. Filter & Search Bar */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-1.5 overflow-x-auto py-1">
          <button
            onClick={() => setFilterCategory('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
              filterCategory === 'all'
                ? 'bg-lavender-200 text-lavender-900 font-semibold shadow-soft-sm'
                : 'bg-white text-ink-600 border border-cream-200'
            }`}
          >
            Tümü
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setFilterCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                filterCategory === cat.id
                  ? 'bg-lavender-200 text-lavender-900 font-semibold shadow-soft-sm'
                  : 'bg-white text-ink-600 border border-cream-200'
              }`}
            >
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative w-40 sm:w-52">
            <input
              type="text"
              placeholder="Notlarda ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1 rounded-xl bg-white border border-cream-300 text-xs text-ink-900 focus:outline-none focus:ring-1 focus:ring-lavender-400"
            />
            <Search className="w-3.5 h-3.5 text-ink-400 absolute left-2.5 top-2 pointer-events-none" />
          </div>

          <button
            onClick={() => setShowArchived(!showArchived)}
            className={`text-xs font-medium px-3 py-1.5 rounded-xl transition-all ${
              showArchived
                ? 'bg-cream-300 text-ink-900 font-semibold'
                : 'text-ink-500 hover:text-ink-800'
            }`}
          >
            {showArchived ? 'Aktif Notlar' : 'Arşiv'}
          </button>
        </div>
      </div>

      {/* 3. Thought Cards List (Empathetic Empty State!) */}
      <div className="space-y-3">
        {filteredItems.length === 0 ? (
          <div className="bg-white p-8 rounded-4xl border border-cream-300 text-center shadow-soft-sm space-y-1">
            <span className="text-3xl block mb-1">🪶</span>
            <p className="text-xs font-semibold text-ink-800">
              {showArchived ? 'Arşivde not bulunmuyor.' : 'Henüz bir not eklemedin.'}
            </p>
            <p className="text-[11px] text-ink-400 max-w-sm mx-auto">
              Aklına gelen herhangi bir ayrıntıyı, fikri veya rahatlatıcı bir düşünceyi yukarıdaki alana dökebilirsin.
            </p>
          </div>
        ) : (
          filteredItems.map(item => {
            const catObj = categories.find(c => c.id === item.category) || categories[0];
            return (
              <div
                key={item.id}
                className="bg-white p-4 sm:p-5 rounded-3xl border border-cream-300 shadow-soft-sm hover:border-lavender-300 transition-all flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 group"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${catObj.bg} ${catObj.text}`}>
                      {catObj.icon} {catObj.label}
                    </span>
                    <span className="text-[10px] text-ink-400">{item.createdAt}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-900 leading-relaxed break-words whitespace-pre-wrap">
                    {item.content}
                  </p>
                </div>

                {/* Action buttons */}
                <div className="flex items-center gap-1.5 self-end sm:self-center shrink-0">
                  {!item.isArchived && (
                    <button
                      onClick={() => convertBrainDumpToTask(item.id, 'daily', 'medium')}
                      className="px-3 py-1.5 rounded-xl bg-sage-100 hover:bg-sage-200 text-sage-900 text-xs font-medium flex items-center gap-1.5 transition-colors shadow-soft-sm"
                      title="Bu düşünceyi bugünün görev listesine taşı"
                    >
                      <CheckSquare className="w-3.5 h-3.5 text-sage-700" />
                      <span>Göreve Dönüştür</span>
                    </button>
                  )}

                  <button
                    onClick={() => {
                      setEditingItem(item);
                      setEditContent(item.content);
                    }}
                    className="p-1.5 rounded-lg text-ink-400 hover:text-ink-700 hover:bg-cream-100"
                    title="Düzenle"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => archiveBrainDumpItem(item.id)}
                    className="p-1.5 rounded-lg text-ink-400 hover:text-ink-700 hover:bg-cream-100"
                    title={item.isArchived ? 'Arşivden Çıkar' : 'Arşivle'}
                  >
                    <Archive className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => deleteBrainDumpItem(item.id)}
                    className="p-1.5 rounded-lg text-ink-400 hover:text-pink-700 hover:bg-pink-50"
                    title="Sil"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* 4. Edit Note Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-ink-900/30 backdrop-blur-sm"
            onClick={() => setEditingItem(null)}
          />
          <div className="relative w-full max-w-md bg-cream-50 rounded-4xl p-6 shadow-soft-lg border border-lavender-200 z-10 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-cream-300">
              <h3 className="text-sm font-semibold text-ink-900">Düşünceyi Düzenle</h3>
              <button
                onClick={() => setEditingItem(null)}
                className="p-1 rounded-full text-ink-400 hover:text-ink-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <textarea
                rows={4}
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                required
                autoFocus
                className="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-lavender-200 text-xs text-ink-900"
              />

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-2 rounded-xl text-xs text-ink-600 hover:bg-cream-200"
                >
                  Vazgeç
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-lavender-300 hover:bg-lavender-400 text-lavender-900"
                >
                  Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
