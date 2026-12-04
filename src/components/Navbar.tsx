import React, { useState } from 'react';
import {
  Home,
  CheckSquare,
  BookOpen,
  Timer,
  Sparkles,
  Feather,
  GitMerge,
  Users,
  LineChart,
  User,
  Plus,
  Menu,
  X,
  Compass,
  ChevronRight,
  GraduationCap,
  WifiOff,
  Wifi
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AudioPlayerWidget } from './AudioPlayerWidget';

export const Navbar: React.FC = () => {
  const { currentTab, setCurrentTab, profile, setQuickAddOpen, focusTimer, isOnline } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Desktop navigation items
  const mainNavItems = [
    { id: 'home', label: 'Ana Sayfa', icon: Home, color: 'text-lavender-700' },
    { id: 'tasks', label: 'Görevler', icon: CheckSquare, color: 'text-sage-700' },
    { id: 'breakdown', label: 'Birlikte Başlayalım', icon: GitMerge, color: 'text-sage-800' },
    { id: 'study', label: 'Çalışma Alanım', icon: BookOpen, color: 'text-softblue-700' },
    { id: 'focus', label: 'Odak Modu', icon: Timer, color: 'text-pink-700' },
    { id: 'habits', label: 'Alışkanlıklar', icon: Sparkles, color: 'text-lavender-700' },
    { id: 'braindump', label: 'Zihin Boşaltma', icon: Feather, color: 'text-softblue-700' },
    { id: 'learning', label: 'Öğrenme Köşesi', icon: GraduationCap, color: 'text-lavender-800' },
    { id: 'social', label: 'Topluluk & İlham', icon: Users, color: 'text-pink-700' },
    { id: 'progress', label: 'İlerlemem', icon: LineChart, color: 'text-lavender-700' },
    { id: 'profile', label: 'Profilim', icon: User, color: 'text-ink-700' },
  ];

  // Mobile bottom bar items (strictly 5 as requested in spec)
  const mobileBottomItems = [
    { id: 'home', label: 'Ana Sayfa', icon: Home },
    { id: 'tasks', label: 'Görevler', icon: CheckSquare },
    { id: 'focus', label: 'Odak', icon: Timer },
    { id: 'progress', label: 'İlerleme', icon: LineChart },
    { id: 'profile', label: 'Profil', icon: User },
  ];

  // Secondary items for mobile slide-over sheet
  const secondaryMobileItems = [
    { id: 'breakdown', label: 'Birlikte Başlayalım', desc: '30 kategorili ADHD adımlara bölme rehberi', icon: GitMerge, color: 'bg-sage-100 text-sage-800' },
    { id: 'study', label: 'Çalışma Alanım', desc: 'Dersler, hedefler, notlar & süreler', icon: BookOpen, color: 'bg-softblue-100 text-softblue-800' },
    { id: 'habits', label: 'Alışkanlıklar & Rutinler', desc: 'Su, nefes, cezasız esnek takip', icon: Sparkles, color: 'bg-lavender-100 text-lavender-800' },
    { id: 'braindump', label: 'Zihin Boşaltma', desc: 'Hızlı düşünce & fikir kutusu', icon: Feather, color: 'bg-pink-100 text-pink-800' },
    { id: 'learning', label: 'Öğrenme Köşesi', desc: 'Bilimsel ADHD & yürütücü işlevler rehberi', icon: GraduationCap, color: 'bg-lavender-100 text-lavender-800' },
    { id: 'social', label: 'Topluluk & İlham', desc: 'Destekleyici paylaşımlar', icon: Users, color: 'bg-cream-200 text-ink-800' },
  ];

  const displayName = profile.firstName
    ? `${profile.firstName} ${profile.lastName}`.trim()
    : profile.displayName || 'Kullanıcı';

  return (
    <>
      {/* ================= DESKTOP SIDEBAR ================= */}
      <aside className="hidden lg:flex flex-col w-64 h-screen fixed left-0 top-0 bg-cream-100 border-r border-cream-300 z-30 select-none overflow-y-auto">
        {/* Brand Header */}
        <div className="p-5 pb-4 border-b border-cream-300 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-lavender-200 via-pink-200 to-sage-200 flex items-center justify-center shadow-soft-sm">
              <span className="text-lavender-800 font-serif font-bold text-lg">M</span>
            </div>
            <div>
              <span className="font-serif font-semibold text-lg text-ink-900 tracking-tight">Mindora</span>
              <p className="text-[10px] text-ink-500 uppercase tracking-widest font-medium">Sakin Yaşam</p>
            </div>
          </div>

          {/* Online / Offline status */}
          <span
            className="p-1 rounded-full text-ink-400"
            title={isOnline ? 'Çevrimiçi' : 'Çevrimdışı (Yerel Mod)'}
          >
            {isOnline ? (
              <Wifi className="w-3.5 h-3.5 text-sage-600" />
            ) : (
              <WifiOff className="w-3.5 h-3.5 text-pink-600" />
            )}
          </span>
        </div>

        {/* Focus Timer Status Banner if running */}
        {focusTimer.isActive && (
          <div
            onClick={() => setCurrentTab('focus')}
            className="mx-4 mt-3 p-3 rounded-2xl bg-lavender-100 border border-lavender-300 cursor-pointer hover:bg-lavender-200 transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-sage-500 animate-ping"></span>
                <span className="text-xs font-semibold text-lavender-900">Odak Seansı Aktif</span>
              </div>
              <span className="text-xs font-mono font-medium text-lavender-800">
                {Math.floor(focusTimer.remainingSeconds / 60)}:
                {(focusTimer.remainingSeconds % 60).toString().padStart(2, '0')}
              </span>
            </div>
          </div>
        )}

        {/* Quick Add Button */}
        <div className="px-4 pt-3 pb-2">
          <button
            onClick={() => setQuickAddOpen(true)}
            className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-lavender-200 to-pink-100 hover:from-lavender-300 hover:to-pink-200 text-ink-900 font-medium text-xs flex items-center justify-center gap-2 shadow-soft-sm transition-all active:scale-[0.98]"
          >
            <Plus className="w-4 h-4 text-lavender-800" />
            <span>Hızlı Ekle</span>
          </button>
        </div>

        {/* Navigation Menu List */}
        <nav className="flex-1 px-3 py-2 space-y-1">
          {mainNavItems.map(item => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-lavender-200/80 text-ink-900 font-semibold shadow-soft-sm'
                    : 'text-ink-600 hover:bg-cream-200 hover:text-ink-900'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-lavender-800' : item.color}`} />
                <span className="flex-1 text-left">{item.label}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-lavender-700" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Profile Card Footer */}
        <div className="p-3 border-t border-cream-300">
          <div
            onClick={() => setCurrentTab('profile')}
            className="flex items-center gap-3 p-2 rounded-2xl hover:bg-cream-200 cursor-pointer transition-all"
          >
            {profile.avatarUrl ? (
              <img
                src={profile.avatarUrl}
                alt={displayName}
                className="w-9 h-9 rounded-full object-cover ring-2 ring-lavender-200"
              />
            ) : (
              <div className="w-9 h-9 rounded-full bg-lavender-200 text-lavender-900 font-bold text-xs flex items-center justify-center ring-2 ring-lavender-300">
                {profile.firstName ? profile.firstName[0] : 'M'}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-ink-900 truncate">{displayName}</p>
              <p className="text-[11px] text-ink-500 truncate">@{profile.username}</p>
            </div>
            <ChevronRight className="w-4 h-4 text-ink-400" />
          </div>
        </div>
      </aside>

      {/* ================= MOBILE TOP HEADER ================= */}
      <header className="lg:hidden sticky top-0 bg-cream-200/90 backdrop-blur-md border-b border-cream-300 px-4 py-3 z-30 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-lavender-200 to-pink-200 flex items-center justify-center shadow-soft-sm">
            <span className="text-lavender-800 font-serif font-bold text-sm">M</span>
          </div>
          <div>
            <h1 className="font-serif font-semibold text-base text-ink-900 leading-tight">Mindora</h1>
            <p className="text-[10px] text-ink-500">
              {new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'short' })}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Ambient Sound Pill */}
          <AudioPlayerWidget />

          {/* Quick Add Button */}
          <button
            onClick={() => setQuickAddOpen(true)}
            className="p-2 rounded-full bg-lavender-200 text-lavender-900 hover:bg-lavender-300 transition-colors shadow-soft-sm"
            title="Hızlı Ekle"
          >
            <Plus className="w-4 h-4" />
          </button>

          {/* More menu drawer trigger */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 rounded-full bg-white/80 border border-cream-400 text-ink-700 hover:bg-cream-100 transition-colors shadow-soft-sm"
            title="Tüm Bölümler"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* ================= MOBILE BOTTOM NAVIGATION (Strictly 5 items) ================= */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-cream-300 px-2 py-1.5 z-30 shadow-soft-lg flex items-center justify-around">
        {mobileBottomItems.map(item => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-2xl transition-all relative ${
                isActive
                  ? 'text-lavender-900 font-semibold'
                  : 'text-ink-500 hover:text-ink-800'
              }`}
            >
              <div
                className={`p-1 rounded-xl transition-all ${
                  isActive ? 'bg-lavender-200 scale-105' : 'bg-transparent'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] mt-0.5">{item.label}</span>
              {isActive && (
                <span className="w-1 h-1 rounded-full bg-lavender-700 absolute bottom-0.5" />
              )}
            </button>
          );
        })}
      </nav>

      {/* ================= MOBILE SLIDE-OVER SHEET FOR EXTRA PAGES ================= */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end">
          <div
            className="fixed inset-0 bg-ink-900/30 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative bg-cream-50 rounded-t-4xl p-5 border-t border-lavender-200 max-h-[85vh] overflow-y-auto shadow-soft-lg z-10 animate-in slide-in-from-bottom duration-200">
            <div className="w-12 h-1 bg-cream-400 rounded-full mx-auto mb-4" />

            <div className="flex items-center justify-between pb-3 mb-4 border-b border-cream-300">
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-lavender-700" />
                <h3 className="text-sm font-semibold text-ink-900">Diğer Alanlar & Şablonlar</h3>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 rounded-full text-ink-400 hover:text-ink-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 mb-6">
              {secondaryMobileItems.map(item => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 p-3 rounded-2xl text-left transition-all ${
                      isActive ? 'bg-lavender-100 border border-lavender-300' : 'bg-white hover:bg-cream-100 border border-cream-200'
                    }`}
                  >
                    <div className={`p-2.5 rounded-xl ${item.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-ink-900">{item.label}</p>
                      <p className="text-[11px] text-ink-500">{item.desc}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-ink-400" />
                  </button>
                );
              })}
            </div>

            {/* User profile quick peek */}
            <div
              onClick={() => {
                setCurrentTab('profile');
                setMobileMenuOpen(false);
              }}
              className="p-3 bg-white rounded-2xl border border-cream-300 flex items-center gap-3 cursor-pointer"
            >
              {profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={displayName}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-lavender-200"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-lavender-200 text-lavender-900 font-bold text-xs flex items-center justify-center">
                  {profile.firstName ? profile.firstName[0] : 'M'}
                </div>
              )}
              <div className="flex-1">
                <p className="text-xs font-semibold text-ink-900">{displayName}</p>
                <p className="text-[11px] text-ink-500">@{profile.username} • Profil & Yedekleme</p>
              </div>
              <ChevronRight className="w-4 h-4 text-ink-400" />
            </div>
          </div>
        </div>
      )}
    </>
  );
};
