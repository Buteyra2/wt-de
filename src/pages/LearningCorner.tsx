import React, { useState } from 'react';
import {
  BookOpen,
  Sparkles,
  ExternalLink,
  Clock,
  ShieldCheck,
  ChevronRight,
  Search,
  Filter,
  CheckCircle2,
  X
} from 'lucide-react';
import { learningArticles } from '../data/learningCornerData';
import { LearningArticle } from '../types';

export const LearningCorner: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<LearningArticle | null>(null);

  const categories = [
    { id: 'all', label: 'Tüm Konular' },
    { id: 'executive_functions', label: 'Yürütücü İşlevler' },
    { id: 'initiation', label: 'Göreve Başlama' },
    { id: 'time', label: 'Zaman Algısı' },
    { id: 'learning', label: 'Öğrenme Yöntemleri' },
    { id: 'procrastination', label: 'Erteleme & Şefkat' },
  ];

  const filteredArticles = learningArticles.filter(art => {
    if (selectedCategory !== 'all' && art.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        art.title.toLowerCase().includes(q) ||
        art.summary.toLowerCase().includes(q) ||
        art.categoryLabel.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6 pb-24 max-w-4xl mx-auto">
      {/* 1. Header Banner */}
      <div className="bg-gradient-to-br from-lavender-50 via-cream-100 to-softblue-50 p-6 sm:p-8 rounded-3xl border border-lavender-200 shadow-soft-sm">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-2xl bg-white/80 text-lavender-800 shadow-soft-sm">
            <BookOpen className="w-5 h-5" />
          </span>
          <h1 className="font-serif text-2xl font-semibold text-ink-900">Öğrenme Köşesi</h1>
        </div>
        <p className="text-xs text-ink-600 mt-1 max-w-xl leading-relaxed">
          ADHD, yürütücü işlevler, odaklanma ve erteleme üzerine bilimsel temelli, güvenilir kaynaklara dayanan sakin rehber. Bu içerikler tıbbi tanı veya tedavi amaçlı değildir.
        </p>

        <div className="flex items-center gap-2 mt-4 pt-3 border-t border-cream-200 text-[11px] text-ink-500">
          <ShieldCheck className="w-4 h-4 text-sage-600 shrink-0" />
          <span>Kaynaklar: CHADD, CDC, NHS, NIMH, APA ve hakemli akademik araştırmalar.</span>
        </div>
      </div>

      {/* 2. Search & Category Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1 scrollbar-none">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-lavender-200 text-lavender-900 font-semibold ring-1 ring-lavender-300 shadow-soft-sm'
                  : 'bg-white text-ink-600 hover:bg-cream-100 border border-cream-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            placeholder="Konu veya anahtar kelime ara..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3.5 py-1.5 rounded-2xl bg-white border border-cream-300 text-xs text-ink-900 focus:outline-none focus:ring-1 focus:ring-lavender-400 placeholder:text-ink-400"
          />
          <Search className="w-4 h-4 text-ink-400 absolute left-3 top-2.5 pointer-events-none" />
        </div>
      </div>

      {/* 3. Articles List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filteredArticles.map(article => (
          <div
            key={article.id}
            onClick={() => setActiveArticle(article)}
            className="bg-white p-5 rounded-3xl border border-cream-300 shadow-soft-sm hover:border-lavender-300 transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] mb-2">
                <span className="font-semibold text-lavender-900 bg-lavender-100 px-2.5 py-0.5 rounded-full">
                  {article.categoryLabel}
                </span>
                <span className="text-ink-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {article.readTime}
                </span>
              </div>

              <h3 className="text-sm font-semibold text-ink-900 group-hover:text-lavender-900 transition-colors leading-snug">
                {article.title}
              </h3>
              <p className="text-xs text-ink-600 mt-2 line-clamp-3 leading-relaxed">
                {article.summary}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-cream-200 flex items-center justify-between text-xs text-lavender-800 font-medium">
              <span>Makaleyi Oku</span>
              <ChevronRight className="w-4 h-4 text-lavender-600 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

      {/* 4. Full Article Modal Dialog */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-ink-900/30 backdrop-blur-sm"
            onClick={() => setActiveArticle(null)}
          />
          <div className="relative w-full max-w-2xl bg-cream-50 rounded-4xl p-6 sm:p-8 shadow-soft-lg border border-lavender-200 z-10 animate-in fade-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-cream-300">
              <span className="text-xs font-semibold text-lavender-900 bg-lavender-200/80 px-3 py-1 rounded-full">
                {activeArticle.categoryLabel} • {activeArticle.readTime}
              </span>
              <button
                onClick={() => setActiveArticle(null)}
                className="p-1.5 rounded-full text-ink-400 hover:text-ink-700 hover:bg-cream-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h2 className="font-serif text-xl sm:text-2xl font-bold text-ink-900 leading-tight">
              {activeArticle.title}
            </h2>
            <p className="text-xs text-ink-500 italic mt-1 pb-4 border-b border-cream-200">
              {activeArticle.summary}
            </p>

            {/* Article Paragraphs */}
            <div className="space-y-3.5 my-5 text-xs sm:text-sm text-ink-800 leading-relaxed">
              {activeArticle.content.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Practical Takeaways Card */}
            <div className="p-4 rounded-2xl bg-sage-50 border border-sage-200 my-4 space-y-2">
              <h4 className="text-xs font-semibold text-sage-900 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-sage-700" />
                Günlük Yaşama Uyarlanabilir Pratik Adımlar
              </h4>
              <ul className="space-y-1.5 pl-2 text-xs text-ink-800">
                {activeArticle.practicalTips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-sage-600 font-bold">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Verified Scientific Sources */}
            <div className="pt-4 border-t border-cream-300 space-y-2">
              <h4 className="text-[11px] font-semibold text-ink-500 uppercase tracking-wider">
                Doğrulanabilir Bilimsel Kaynaklar
              </h4>
              <div className="space-y-1.5">
                {activeArticle.sources.map((src, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-white border border-cream-200 flex items-center justify-between text-xs"
                  >
                    <div>
                      <p className="font-medium text-ink-900">{src.name}</p>
                      <p className="text-[10px] text-ink-500">{src.organization}</p>
                    </div>
                    {src.url && (
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lavender-800 hover:text-lavender-900 flex items-center gap-1 font-medium hover:underline text-[11px] ml-2 shrink-0"
                      >
                        <span>Kaynağı Gör</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

