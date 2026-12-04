import React, { useState, useRef } from 'react';
import {
  User,
  Edit3,
  Lock,
  Globe,
  Calendar,
  Sparkles,
  BookOpen,
  Camera,
  Trash2,
  Database,
  CheckCircle2,
  Download,
  AlertTriangle,
  ShieldCheck,
  X,
  Plus,
  Upload,
  LogIn,
  LogOut
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { uploadProfileAvatar, isSupabaseConfigured } from '../lib/supabase';

export const Profile: React.FC = () => {
  const {
    profile,
    updateProfile,
    tasks,
    studySessions,
    habits,
    posts,
    deletePost,
    exportMyData,
    purgeMyData,
    authUser,
    setAuthModalOpen,
    signOutAccount,
    showToast,
  } = useApp();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  // Form states
  const [firstName, setFirstName] = useState(profile.firstName || '');
  const [lastName, setLastName] = useState(profile.lastName || '');
  const [username, setUsername] = useState(profile.username || '');
  const [bio, setBio] = useState(profile.bio || '');
  const [interestsText, setInterestsText] = useState(profile.interests.join(', '));
  const [isPrivate, setIsPrivate] = useState(profile.isPrivate);
  const [dailyFocusGoal, setDailyFocusGoal] = useState(profile.focusGoalDailyMinutes || 60);

  // Real statistics strictly computed from actual user logs
  const completedTasksCount = tasks.filter(t => t.completed).length;
  const totalStudyMinutes = studySessions.reduce((acc, s) => acc + s.durationMinutes, 0);
  const totalStudyHours = Math.floor(totalStudyMinutes / 60);
  const myPosts = posts.filter(p => p.authorId === profile.id);

  // Device Native Local File Picker Handler
  const handleAvatarFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingAvatar(true);
    const result = await uploadProfileAvatar(file, profile.id || 'owner');
    setUploadingAvatar(false);

    if (result.error) {
      showToast(result.error);
    } else if (result.url) {
      updateProfile({ avatarUrl: result.url });
      showToast('Profil fotoğrafın güncellendi 🌸');
    }

    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleRemoveAvatar = () => {
    updateProfile({ avatarUrl: '' });
    showToast('Profil fotoğrafı kaldırıldı.');
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      username: username.trim(),
      bio: bio.trim(),
      interests: interestsText.split(',').map(s => s.trim()).filter(Boolean),
      isPrivate,
      focusGoalDailyMinutes: Number(dailyFocusGoal) || 60,
    });
    setEditModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-24 max-w-3xl mx-auto">
      {/* Hidden local file input for avatar picker */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleAvatarFileChange}
        className="hidden"
      />

      {/* 1. Main Profile Card */}
      <div className="bg-white p-6 sm:p-8 rounded-4xl border border-cream-300 shadow-soft-sm relative overflow-hidden">
        {/* Banner top */}
        <div className="h-28 -mx-6 -mt-6 sm:-mx-8 sm:-mt-8 bg-gradient-to-r from-lavender-200 via-pink-100 to-softblue-200 mb-4" />

        <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-4 -mt-16 sm:-mt-14 mb-4 relative z-10">
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 text-center sm:text-left">
            {/* Avatar with Camera Overlay Trigger */}
            <div className="relative group">
              {profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={profile.displayName}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover ring-4 ring-white shadow-soft-md"
                />
              ) : (
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-lavender-200 text-lavender-900 flex items-center justify-center font-serif text-3xl font-bold ring-4 ring-white shadow-soft-md">
                  {profile.firstName ? profile.firstName[0].toUpperCase() : 'M'}
                </div>
              )}

              {/* Local File Picker Button */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadingAvatar}
                className="absolute bottom-0 right-0 p-2 rounded-full bg-white hover:bg-cream-100 text-ink-800 shadow-soft-md border border-cream-300 transition-all active:scale-95"
                title="Cihazından fotoğraf seç (JPG, PNG, WEBP)"
              >
                <Camera className="w-4 h-4 text-lavender-800" />
              </button>
            </div>

            <div>
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <h1 className="font-serif text-xl sm:text-2xl font-bold text-ink-900">
                  {profile.firstName && profile.lastName
                    ? `${profile.firstName} ${profile.lastName}`
                    : profile.displayName}
                </h1>
                {profile.isPrivate ? (
                  <span className="p-1 rounded-full bg-cream-200 text-ink-600" title="Kişisel / Özel Profil">
                    <Lock className="w-3.5 h-3.5" />
                  </span>
                ) : (
                  <span className="p-1 rounded-full bg-sage-100 text-sage-800" title="Açık Profil">
                    <Globe className="w-3.5 h-3.5" />
                  </span>
                )}
              </div>
              <p className="text-xs text-ink-500 font-medium">@{profile.username}</p>
              {profile.email && (
                <p className="text-[11px] text-ink-400 mt-0.5">{profile.email}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setFirstName(profile.firstName || '');
                setLastName(profile.lastName || '');
                setUsername(profile.username || '');
                setBio(profile.bio || '');
                setInterestsText(profile.interests.join(', '));
                setIsPrivate(profile.isPrivate);
                setDailyFocusGoal(profile.focusGoalDailyMinutes || 60);
                setEditModalOpen(true);
              }}
              className="px-4 py-2 rounded-2xl bg-lavender-200 hover:bg-lavender-300 text-lavender-900 text-xs font-semibold flex items-center gap-1.5 shadow-soft-sm transition-all"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Profili Düzenle</span>
            </button>

            {authUser ? (
              <button
                onClick={signOutAccount}
                className="px-3 py-2 rounded-2xl bg-cream-200 hover:bg-cream-300 text-ink-700 text-xs font-medium flex items-center gap-1 transition-colors"
                title="Çıkış yap"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={() => setAuthModalOpen(true)}
                className="px-3 py-2 rounded-2xl bg-sage-100 hover:bg-sage-200 text-sage-900 text-xs font-semibold flex items-center gap-1 transition-colors"
                title="Şifresiz e-posta girişi"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Giriş Yap</span>
              </button>
            )}
          </div>
        </div>

        {/* Bio */}
        <p className="text-xs sm:text-sm text-ink-700 leading-relaxed mt-2 text-center sm:text-left">
          {profile.bio || 'Henüz bir biyografi eklenmedi.'}
        </p>

        {/* Interests */}
        {profile.interests.length > 0 && (
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 mt-4 pt-3 border-t border-cream-200">
            {profile.interests.map((interest, i) => (
              <span
                key={i}
                className="text-[11px] font-medium px-3 py-1 rounded-full bg-cream-100 text-ink-700 border border-cream-200"
              >
                #{interest}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* 2. Real Statistics Overview (Strictly Authenticated Real Data Only!) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white p-4 rounded-3xl border border-cream-300 text-center shadow-soft-sm">
          <span className="text-[10px] font-semibold text-ink-500 uppercase tracking-wider">Tamamlanan Görevler</span>
          <p className="text-xl font-bold text-ink-900 mt-1">{completedTasksCount}</p>
          <span className="text-[10px] text-sage-700 font-medium">Kayıtlı görev</span>
        </div>

        <div className="bg-white p-4 rounded-3xl border border-cream-300 text-center shadow-soft-sm">
          <span className="text-[10px] font-semibold text-ink-500 uppercase tracking-wider">Odak Süresi</span>
          <p className="text-xl font-bold text-ink-900 mt-1">{totalStudyHours} sa {totalStudyMinutes % 60} dk</p>
          <span className="text-[10px] text-softblue-700 font-medium">{studySessions.length} seans</span>
        </div>

        <div className="bg-white p-4 rounded-3xl border border-cream-300 text-center shadow-soft-sm">
          <span className="text-[10px] font-semibold text-ink-500 uppercase tracking-wider">Alışkanlıklar</span>
          <p className="text-xl font-bold text-ink-900 mt-1">{habits.length}</p>
          <span className="text-[10px] text-lavender-800 font-medium">Aktif takip</span>
        </div>

        <div className="bg-white p-4 rounded-3xl border border-cream-300 text-center shadow-soft-sm">
          <span className="text-[10px] font-semibold text-ink-500 uppercase tracking-wider">Günlük Hedef</span>
          <p className="text-xl font-bold text-ink-900 mt-1">{profile.focusGoalDailyMinutes} dk</p>
          <span className="text-[10px] text-pink-700 font-medium">Baskısız ritim</span>
        </div>
      </div>

      {/* 3. My Posts & Reflections */}
      <div className="bg-white p-6 rounded-3xl border border-cream-300 shadow-soft-sm space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-cream-200">
          <h2 className="text-sm font-semibold text-ink-900">Kişisel Paylaşımlarım</h2>
          <span className="text-xs text-ink-500">{myPosts.length} paylaşım</span>
        </div>

        {myPosts.length === 0 ? (
          <p className="text-xs text-ink-500 italic py-5 text-center">
            Henüz bir paylaşım yapmadın. İstersen Topluluk alanından küçük bir zaferini paylaşabilirsin 🌸
          </p>
        ) : (
          <div className="space-y-2.5">
            {myPosts.map(post => (
              <div
                key={post.id}
                className="p-3.5 rounded-2xl bg-cream-50 border border-cream-200 flex items-start justify-between gap-3 text-xs"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    {post.badge && (
                      <span className="text-[10px] font-semibold bg-lavender-100 text-lavender-800 px-2 py-0.5 rounded-full">
                        {post.badge}
                      </span>
                    )}
                    <span className="text-[10px] text-ink-400">{post.createdAt}</span>
                  </div>
                  <p className="text-ink-800 leading-relaxed">{post.content}</p>
                </div>
                <button
                  onClick={() => deletePost(post.id)}
                  className="text-ink-300 hover:text-pink-700 p-1"
                  title="Paylaşımı sil"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 4. Data Privacy, Storage & Export Management (Section 18 & 19) */}
      <div className="bg-white p-6 rounded-3xl border border-cream-300 shadow-soft-sm space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-cream-200">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-lavender-700" />
            <h2 className="text-sm font-semibold text-ink-900">Veri Güvenliği & Dışa Aktarma</h2>
          </div>
          <span
            className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full ${
              isSupabaseConfigured ? 'bg-sage-100 text-sage-800' : 'bg-lavender-100 text-lavender-800'
            }`}
          >
            {isSupabaseConfigured ? 'Supabase Bulut + RLS' : 'Cihaz İçi Şifreli Depolama'}
          </span>
        </div>

        <p className="text-xs text-ink-600 leading-relaxed">
          Mindora'da tüm görevleriniz, çalışma notlarınız, duygu ve enerji kontrolleriniz <strong>varsayılan olarak tamamen özeldir</strong>. Açıkça paylaşmadığınız hiçbir veri sosyal alanda görünmez.
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            onClick={exportMyData}
            className="px-4 py-2.5 rounded-2xl bg-cream-100 hover:bg-lavender-100 text-ink-800 text-xs font-semibold flex items-center gap-2 transition-colors border border-cream-300"
          >
            <Download className="w-3.5 h-3.5 text-lavender-700" />
            <span>Verilerimi JSON Olarak İndir (Yedekle)</span>
          </button>

          <button
            onClick={() => setDeleteConfirmOpen(true)}
            className="px-4 py-2.5 rounded-2xl bg-pink-50 hover:bg-pink-100 text-pink-800 text-xs font-semibold flex items-center gap-1.5 transition-colors border border-pink-200"
          >
            <Trash2 className="w-3.5 h-3.5 text-pink-700" />
            <span>Tüm Verilerimi Güvenle Sil</span>
          </button>
        </div>
      </div>

      {/* 5. Edit Profile Modal */}
      {editModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-ink-900/30 backdrop-blur-sm"
            onClick={() => setEditModalOpen(false)}
          />
          <div className="relative w-full max-w-md bg-cream-50 rounded-4xl p-6 sm:p-7 shadow-soft-lg border border-lavender-200 z-10 animate-in fade-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-cream-300">
              <h3 className="text-sm font-semibold text-ink-900">Profili Düzenle</h3>
              <button
                onClick={() => setEditModalOpen(false)}
                className="p-1 rounded-full text-ink-400 hover:text-ink-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-ink-700 mb-1">Adın</label>
                  <input
                    type="text"
                    value={firstName}
                    placeholder="Adınız"
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-lavender-200 text-xs text-ink-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-ink-700 mb-1">Soyadın</label>
                  <input
                    type="text"
                    value={lastName}
                    placeholder="Soyadınız"
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-lavender-200 text-xs text-ink-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">Kullanıcı Adı</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-cream-300 text-xs text-ink-900"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">Biyografi / Hakkımda</label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-cream-300 text-xs text-ink-900"
                />
              </div>

              {/* Photo Change/Remove Buttons */}
              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">Profil Fotoğrafı</label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex-1 py-2 px-3 rounded-xl bg-white border border-cream-300 text-xs font-medium text-ink-800 hover:bg-cream-100 flex items-center justify-center gap-1.5"
                  >
                    <Upload className="w-3.5 h-3.5 text-lavender-700" />
                    <span>Cihazdan Fotoğraf Seç</span>
                  </button>
                  {profile.avatarUrl && (
                    <button
                      type="button"
                      onClick={handleRemoveAvatar}
                      className="py-2 px-3 rounded-xl bg-pink-50 border border-pink-200 text-xs font-medium text-pink-700 hover:bg-pink-100"
                    >
                      Kaldır
                    </button>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">İlgi Alanları (Virgülle ayırın)</label>
                <input
                  type="text"
                  value={interestsText}
                  onChange={(e) => setInterestsText(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-cream-300 text-xs text-ink-900"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">Günlük Odak Hedefi (Dakika)</label>
                <input
                  type="number"
                  min="15"
                  max="480"
                  step="15"
                  value={dailyFocusGoal}
                  onChange={(e) => setDailyFocusGoal(Number(e.target.value))}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-cream-300 text-xs text-ink-900"
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-2xl bg-white border border-cream-300">
                <div>
                  <span className="text-xs font-semibold text-ink-900 block">Gizli Kişisel Profil</span>
                  <span className="text-[10px] text-ink-500">Paylaşımlarını sadece sen gör</span>
                </div>
                <input
                  type="checkbox"
                  checked={isPrivate}
                  onChange={(e) => setIsPrivate(e.target.checked)}
                  className="w-4 h-4 accent-lavender-500 rounded"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-cream-200">
                <button
                  type="button"
                  onClick={() => setEditModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs text-ink-600 hover:bg-cream-200"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-lavender-300 hover:bg-lavender-400 text-lavender-900 shadow-soft-sm"
                >
                  Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 6. Account Data Purge Confirmation Dialog */}
      {deleteConfirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-ink-900/40 backdrop-blur-sm"
            onClick={() => setDeleteConfirmOpen(false)}
          />
          <div className="relative w-full max-w-sm bg-white rounded-3xl p-6 shadow-soft-lg border border-pink-200 z-10 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-pink-100 text-pink-700 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-base font-bold text-ink-900">
              Tüm Verileri Temizlemek İstiyor musun?
            </h3>
            <p className="text-xs text-ink-600 leading-relaxed">
              Bu işlem cihazındaki tüm görevleri, çalışma geçmişini ve alışkanlık kayıtlarını kalıcı olarak silecektir. İstersen öncesinde "Verilerimi JSON Olarak İndir" ile yedeğini alabilirsin.
            </p>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteConfirmOpen(false)}
                className="flex-1 py-2 rounded-xl text-xs font-medium text-ink-600 hover:bg-cream-200"
              >
                Vazgeç
              </button>
              <button
                type="button"
                onClick={() => {
                  purgeMyData();
                  setDeleteConfirmOpen(false);
                }}
                className="flex-1 py-2 rounded-xl text-xs font-semibold bg-pink-600 hover:bg-pink-700 text-white shadow-soft-sm"
              >
                Evet, Hepsini Sil
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
