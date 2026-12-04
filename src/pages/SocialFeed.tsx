import React, { useState } from 'react';
import {
  Users,
  Heart,
  MessageCircle,
  Share2,
  Plus,
  Send,
  Trash2,
  Sparkles,
  ShieldCheck,
  Compass,
  X
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SocialFeed: React.FC = () => {
  const { posts, addPost, deletePost, toggleLikePost, addCommentToPost, profile } = useApp();

  const [activeTab, setActiveTab] = useState<'discover' | 'my_posts'>('discover');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostTag, setNewPostTag] = useState('#küçükzafer');
  const [newPostBadge, setNewPostBadge] = useState('🌱 Nazik Başlangıç');
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [openCommentsFor, setOpenCommentsFor] = useState<Record<string, boolean>>({});

  const availableTags = ['#küçükzafer', '#odak', '#özşefkat', '#ders', '#rutin', '#düşünce'];
  const availableBadges = [
    '🌱 Nazik Başlangıç',
    '✨ Derin Odak',
    '🌿 Küçük Zafer',
    '🌸 Huzurlu Mola',
    '📖 Zihin Haritası',
  ];

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;
    addPost(newPostContent.trim(), newPostTag, undefined, newPostBadge);
    setNewPostContent('');
  };

  const handleAddComment = (postId: string) => {
    const text = commentInputs[postId]?.trim();
    if (text) {
      addCommentToPost(postId, text);
      setCommentInputs(prev => ({ ...prev, [postId]: '' }));
    }
  };

  const toggleCommentsView = (postId: string) => {
    setOpenCommentsFor(prev => ({ ...prev, [postId]: !prev[postId] }));
  };

  // Only real posts: In 'discover', show all real public posts; in 'my_posts', show author's own posts
  const displayedPosts = posts.filter(post => {
    if (activeTab === 'my_posts') {
      return post.authorId === profile.id;
    }
    return post.isPublic !== false;
  });

  return (
    <div className="space-y-6 pb-24 max-w-2xl mx-auto">
      {/* 1. Header Banner */}
      <div className="bg-gradient-to-br from-pink-50 via-cream-100 to-lavender-50 p-6 sm:p-7 rounded-3xl border border-pink-200 shadow-soft-sm">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-2xl bg-white/80 text-pink-700 shadow-soft-sm">
            <Users className="w-5 h-5" />
          </span>
          <h1 className="font-serif text-2xl font-semibold text-ink-900">Topluluk & İlham</h1>
        </div>
        <p className="text-xs text-ink-600 mt-1 leading-relaxed">
          Kıyaslama ve liderlik tablosu olmadan, birbirimizin küçük zaferlerini desteklediğimiz şefkatli bir alan 🌸
        </p>

        <div className="flex items-center gap-2 mt-3 pt-2 border-t border-cream-200 text-[10px] text-ink-500">
          <ShieldCheck className="w-3.5 h-3.5 text-sage-600 shrink-0" />
          <span>Kişisel görevlerin, duygu kontrollerin ve notların asla otomatik paylaşılmaz. Yalnızca buraya yazdıkların paylaşılır.</span>
        </div>
      </div>

      {/* 2. Create Post Card */}
      <div className="bg-white p-5 rounded-3xl border border-cream-300 shadow-soft-sm space-y-3">
        <div className="flex items-start gap-3">
          {profile.avatarUrl ? (
            <img
              src={profile.avatarUrl}
              alt={profile.displayName}
              className="w-9 h-9 rounded-full object-cover ring-2 ring-lavender-200 mt-1"
            />
          ) : (
            <div className="w-9 h-9 rounded-full bg-lavender-200 text-lavender-800 flex items-center justify-center font-bold text-xs mt-1">
              {profile.firstName ? profile.firstName[0] : 'M'}
            </div>
          )}
          <div className="flex-1">
            <textarea
              rows={3}
              placeholder="Bugün neyi küçük de olsa başardın? Bir bardak su içmek, masayı silmek veya nazik bir düşünce..."
              value={newPostContent}
              onChange={(e) => setNewPostContent(e.target.value)}
              className="w-full p-3 rounded-2xl bg-cream-50 border border-cream-300 focus:outline-none focus:ring-2 focus:ring-lavender-300 text-xs text-ink-900 placeholder:text-ink-400 resize-none"
            />
          </div>
        </div>

        <div className="flex items-center justify-between flex-wrap gap-2 pt-2 border-t border-cream-200">
          <div className="flex items-center gap-2 flex-wrap">
            <select
              value={newPostTag}
              onChange={(e) => setNewPostTag(e.target.value)}
              className="px-2.5 py-1 rounded-xl bg-cream-100 text-[11px] font-medium text-ink-700 border border-cream-300 focus:outline-none"
            >
              {availableTags.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>

            <select
              value={newPostBadge}
              onChange={(e) => setNewPostBadge(e.target.value)}
              className="px-2.5 py-1 rounded-xl bg-cream-100 text-[11px] font-medium text-ink-700 border border-cream-300 focus:outline-none"
            >
              {availableBadges.map(b => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>

          <button
            onClick={handleCreatePost}
            disabled={!newPostContent.trim()}
            className="px-4 py-2 rounded-2xl bg-lavender-300 hover:bg-lavender-400 disabled:opacity-50 text-lavender-900 text-xs font-semibold shadow-soft-sm transition-all"
          >
            Paylaş
          </button>
        </div>
      </div>

      {/* 3. Feed Tab Selector */}
      <div className="flex items-center justify-center">
        <div className="flex items-center gap-1.5 p-1 bg-cream-100 rounded-2xl border border-cream-300">
          <button
            onClick={() => setActiveTab('discover')}
            className={`px-4 py-1.5 rounded-xl text-xs font-medium transition-all ${
              activeTab === 'discover'
                ? 'bg-white text-ink-900 font-semibold shadow-soft-sm'
                : 'text-ink-600 hover:text-ink-900'
            }`}
          >
            🌱 Keşfet
          </button>
          <button
            onClick={() => setActiveTab('my_posts')}
            className={`px-4 py-1.5 rounded-xl text-xs font-medium transition-all ${
              activeTab === 'my_posts'
                ? 'bg-white text-ink-900 font-semibold shadow-soft-sm'
                : 'text-ink-600 hover:text-ink-900'
            }`}
          >
            🌿 Paylaşımlarım ({posts.filter(p => p.authorId === profile.id).length})
          </button>
        </div>
      </div>

      {/* 4. Posts Feed List (With Empathetic Authentic Empty State!) */}
      <div className="space-y-4">
        {displayedPosts.length === 0 ? (
          <div className="bg-white p-8 rounded-4xl border border-cream-300 text-center shadow-soft-sm space-y-2">
            <span className="text-3xl block">🌸</span>
            <p className="text-xs font-semibold text-ink-900">
              {activeTab === 'my_posts'
                ? 'Henüz bir paylaşım yapmadın.'
                : 'Keşfet alanında henüz paylaşım yok.'}
            </p>
            <p className="text-[11px] text-ink-500 max-w-sm mx-auto leading-relaxed">
              Sahte veya yapay gönderiler bulunmamaktadır. İlk adımı yukarıdaki kutudan paylaşarak topluluğa ilham verebilirsin 🌿
            </p>
          </div>
        ) : (
          displayedPosts.map(post => {
            const hasLiked = post.likes.includes(profile.id);
            const isCommentsOpen = Boolean(openCommentsFor[post.id]);
            const isAuthor = post.authorId === profile.id;

            return (
              <div
                key={post.id}
                className="bg-white p-5 rounded-3xl border border-cream-300 shadow-soft-sm space-y-3"
              >
                {/* Author Info */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    {post.authorAvatar ? (
                      <img
                        src={post.authorAvatar}
                        alt={post.authorName}
                        className="w-10 h-10 rounded-full object-cover ring-2 ring-lavender-200"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-lavender-200 text-lavender-900 flex items-center justify-center font-bold text-xs">
                        {post.authorName ? post.authorName[0] : 'U'}
                      </div>
                    )}
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-semibold text-ink-900">{post.authorName}</span>
                        {post.badge && (
                          <span className="text-[10px] bg-lavender-100 text-lavender-800 px-2 py-0.5 rounded-full font-medium">
                            {post.badge}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-ink-400">@{post.authorUsername} • {post.createdAt}</span>
                    </div>
                  </div>

                  {isAuthor && (
                    <button
                      onClick={() => deletePost(post.id)}
                      className="text-ink-300 hover:text-pink-700 p-1 rounded-lg"
                      title="Paylaşımı sil"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Content */}
                <p className="text-xs sm:text-sm text-ink-800 leading-relaxed whitespace-pre-wrap">
                  {post.content}
                </p>

                {/* Tag pill */}
                {post.tag && (
                  <span className="inline-block text-[11px] font-medium text-lavender-800 bg-lavender-50 px-2.5 py-0.5 rounded-full border border-lavender-200">
                    {post.tag}
                  </span>
                )}

                {/* Actions: Destek Ol (Like) & Yorum */}
                <div className="flex items-center justify-between pt-2 border-t border-cream-200 text-xs text-ink-600">
                  <button
                    onClick={() => toggleLikePost(post.id)}
                    className={`flex items-center gap-1.5 py-1 px-3 rounded-xl transition-all ${
                      hasLiked
                        ? 'text-pink-700 bg-pink-100 font-semibold'
                        : 'hover:bg-cream-100 text-ink-600'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${hasLiked ? 'fill-current' : ''}`} />
                    <span>{post.likes.length > 0 ? post.likes.length : ''} Destek Ol</span>
                  </button>

                  <button
                    onClick={() => toggleCommentsView(post.id)}
                    className="flex items-center gap-1.5 py-1 px-3 rounded-xl hover:bg-cream-100 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{post.comments.length} Yorum</span>
                  </button>
                </div>

                {/* Comments Section */}
                {isCommentsOpen && (
                  <div className="pt-3 border-t border-cream-200 space-y-2.5">
                    {post.comments.length > 0 && (
                      <div className="space-y-2">
                        {post.comments.map(c => (
                          <div key={c.id} className="p-2.5 rounded-2xl bg-cream-50 text-xs">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-semibold text-ink-900">{c.authorName}</span>
                              <span className="text-[10px] text-ink-400">{c.createdAt}</span>
                            </div>
                            <p className="text-ink-700">{c.content}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* New comment input */}
                    <div className="flex items-center gap-2 pt-1">
                      <input
                        type="text"
                        placeholder="Nazik ve destekleyici bir yorum yaz..."
                        value={commentInputs[post.id] || ''}
                        onChange={(e) =>
                          setCommentInputs(prev => ({ ...prev, [post.id]: e.target.value }))
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddComment(post.id);
                          }
                        }}
                        className="flex-1 px-3.5 py-2 rounded-xl bg-cream-50 border border-cream-300 text-xs text-ink-900 focus:outline-none focus:ring-1 focus:ring-lavender-400"
                      />
                      <button
                        onClick={() => handleAddComment(post.id)}
                        className="p-2 rounded-xl bg-lavender-200 hover:bg-lavender-300 text-lavender-900 transition-colors"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
