import React, { useState } from 'react';
import {
  LineChart as LineChartIcon,
  Sparkles,
  Award,
  CheckCircle2,
  Clock,
  Calendar,
  Smile,
  Zap,
  TrendingUp,
  Feather,
  Plus,
  Heart
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { useApp } from '../context/AppContext';

export const Progress: React.FC = () => {
  const { tasks, studySessions, habits, milestones, moodCheckins, showToast, setCurrentTab } = useApp();

  const [reflectionInput, setReflectionInput] = useState('');
  const [reflections, setReflections] = useState<{ id: string; text: string; date: string }[]>([]);

  // Statistics calculation strictly from actual data
  const totalTasksCompleted = tasks.filter(t => t.completed).length;
  const totalStudyMinutes = studySessions.reduce((acc, s) => acc + s.durationMinutes, 0);
  const totalHours = Math.floor(totalStudyMinutes / 60);

  // Past 7 days chart data
  const chartData = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dateStr = d.toISOString().split('T')[0];
    const dayLabel = d.toLocaleDateString('tr-TR', { weekday: 'short' });

    const daySessions = studySessions.filter(s => s.date === dateStr);
    const dayMins = daySessions.reduce((acc, s) => acc + s.durationMinutes, 0);

    const dayTasks = tasks.filter(t => t.dueDate === dateStr && t.completed);

    return {
      day: dayLabel,
      date: dateStr,
      dakika: dayMins,
      gorev: dayTasks.length,
    };
  });

  const hasAnyStudyTimeThisWeek = chartData.some(d => d.dakika > 0);

  // Calendar Heatmap data (last 28 days - 4 weeks)
  const heatmapDays = Array.from({ length: 28 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (27 - i));
    const dateStr = d.toISOString().split('T')[0];
    const sessions = studySessions.filter(s => s.date === dateStr);
    const mins = sessions.reduce((acc, s) => acc + s.durationMinutes, 0);
    const tasksDone = tasks.filter(t => t.dueDate === dateStr && t.completed).length;

    let level = 0;
    if (mins > 0 || tasksDone > 0) level = 1;
    if (mins >= 30 || tasksDone >= 2) level = 2;
    if (mins >= 60 || tasksDone >= 4) level = 3;

    return { dateStr, level, mins, tasksDone };
  });

  const getHeatmapColor = (level: number) => {
    switch (level) {
      case 1:
        return 'bg-sage-200';
      case 2:
        return 'bg-sage-300';
      case 3:
        return 'bg-sage-400 text-white';
      default:
        return 'bg-cream-200 text-ink-500';
    }
  };

  const handleAddReflection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reflectionInput.trim()) return;
    const newRef = {
      id: Date.now().toString(),
      text: reflectionInput.trim(),
      date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }),
    };
    setReflections([newRef, ...reflections]);
    setReflectionInput('');
    showToast('Kişisel farkındalığın nazikçe kaydedildi 🌿');
  };

  return (
    <div className="space-y-6 pb-24 max-w-4xl mx-auto">
      {/* 1. Header Intro */}
      <div className="bg-gradient-to-br from-lavender-50 via-cream-100 to-softblue-50 p-6 sm:p-8 rounded-4xl border border-lavender-200 shadow-soft-sm">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-2xl bg-white/80 text-lavender-800 shadow-soft-sm">
            <LineChartIcon className="w-5 h-5" />
          </span>
          <h1 className="font-serif text-2xl font-semibold text-ink-900">Kişisel İlerlemem</h1>
        </div>
        <p className="text-xs text-ink-600 mt-1 max-w-lg leading-relaxed">
          Kıyaslama yok, yarış yok. Sadece kendi hızında attığın o kıymetli küçük adımların birikimi 🍃
        </p>
      </div>

      {/* 2. Key Metrics Cards (Strictly Real Data!) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white p-4 rounded-3xl border border-cream-300 shadow-soft-sm">
          <div className="w-8 h-8 rounded-xl bg-sage-100 text-sage-800 flex items-center justify-center mb-2">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <span className="text-[10px] font-semibold text-ink-500 uppercase tracking-wider">Tamamlanan Görevler</span>
          <p className="text-xl font-bold text-ink-900 mt-0.5">{totalTasksCompleted}</p>
          <span className="text-[10px] text-sage-700 font-medium">Başarılan adımlar</span>
        </div>

        <div className="bg-white p-4 rounded-3xl border border-cream-300 shadow-soft-sm">
          <div className="w-8 h-8 rounded-xl bg-softblue-100 text-softblue-800 flex items-center justify-center mb-2">
            <Clock className="w-4 h-4" />
          </div>
          <span className="text-[10px] font-semibold text-ink-500 uppercase tracking-wider">Odaklanma Süresi</span>
          <p className="text-xl font-bold text-ink-900 mt-0.5">{totalHours} sa {totalStudyMinutes % 60} dk</p>
          <span className="text-[10px] text-softblue-700 font-medium">{studySessions.length} seans</span>
        </div>

        <div className="bg-white p-4 rounded-3xl border border-cream-300 shadow-soft-sm">
          <div className="w-8 h-8 rounded-xl bg-lavender-100 text-lavender-800 flex items-center justify-center mb-2">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="text-[10px] font-semibold text-ink-500 uppercase tracking-wider">Kazanılan Rozetler</span>
          <p className="text-xl font-bold text-ink-900 mt-0.5">{milestones.length}</p>
          <span className="text-[10px] text-lavender-800 font-medium">Dönüm noktası</span>
        </div>

        <div className="bg-white p-4 rounded-3xl border border-cream-300 shadow-soft-sm">
          <div className="w-8 h-8 rounded-xl bg-pink-100 text-pink-800 flex items-center justify-center mb-2">
            <Smile className="w-4 h-4" />
          </div>
          <span className="text-[10px] font-semibold text-ink-500 uppercase tracking-wider">Ruh Hali Kontrolleri</span>
          <p className="text-xl font-bold text-ink-900 mt-0.5">{moodCheckins.length}</p>
          <span className="text-[10px] text-pink-700 font-medium">Özşefkat takibi</span>
        </div>
      </div>

      {/* 3. Recharts Weekly Visual Distribution Chart */}
      <div className="bg-white p-6 rounded-3xl border border-cream-300 shadow-soft-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-ink-900">Haftalık Odak Süresi (Dakika)</h2>
            <p className="text-xs text-ink-500">Son 7 günde kaydedilen gerçek çalışma süresi</p>
          </div>
          <span className="text-xs font-semibold text-lavender-800 bg-lavender-100 px-3 py-1 rounded-full">
            7 Günlük Dağılım
          </span>
        </div>

        {!hasAnyStudyTimeThisWeek ? (
          <div className="py-10 text-center space-y-2 border border-dashed border-cream-300 rounded-2xl">
            <Clock className="w-8 h-8 text-ink-300 mx-auto" />
            <p className="text-xs font-semibold text-ink-700">Bu hafta henüz çalışma oturumu kaydedilmedi.</p>
            <p className="text-[11px] text-ink-400 max-w-xs mx-auto">
              Odak Modunu veya Çalışma Alanını kullanarak ilk seansını başlattığında grafiğin burada canlanacak.
            </p>
            <button
              onClick={() => setCurrentTab('focus')}
              className="mt-2 px-4 py-2 rounded-2xl bg-lavender-200 hover:bg-lavender-300 text-lavender-900 text-xs font-semibold"
            >
              Odak Moduna Git
            </button>
          </div>
        ) : (
          <div className="h-56 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0ECE4" vertical={false} />
                <XAxis dataKey="day" stroke="#89819B" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#89819B" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: '1rem',
                    border: '1px solid #EAE5F5',
                    boxShadow: '0 4px 16px -2px rgba(60, 50, 75, 0.06)',
                    fontSize: '11px',
                  }}
                  formatter={(val) => [`${val} dk`, 'Odak Süresi']}
                />
                <Bar dataKey="dakika" fill="#C7BCE0" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* 4. Subtle Pastel Calendar Heatmap */}
      <div className="bg-white p-6 rounded-3xl border border-cream-300 shadow-soft-sm space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-cream-200">
          <div>
            <h2 className="text-sm font-semibold text-ink-900">Aylık Ritim Haritası (28 Gün)</h2>
            <p className="text-xs text-ink-500">Her yeşil kare, kendin için ayırdığın zamanı temsil eder</p>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-ink-500">
            <span>Sakin</span>
            <span className="w-2.5 h-2.5 rounded bg-cream-200" />
            <span className="w-2.5 h-2.5 rounded bg-sage-200" />
            <span className="w-2.5 h-2.5 rounded bg-sage-300" />
            <span className="w-2.5 h-2.5 rounded bg-sage-400" />
            <span>Aktif</span>
          </div>
        </div>

        <div className="grid grid-cols-7 sm:grid-cols-14 gap-2 pt-2">
          {heatmapDays.map((d, idx) => (
            <div
              key={d.dateStr}
              className={`h-9 rounded-xl flex items-center justify-center text-[10px] font-medium transition-transform hover:scale-110 cursor-pointer ${getHeatmapColor(
                d.level
              )}`}
              title={`${d.dateStr}: ${d.mins} dk çalışma, ${d.tasksDone} görev`}
            >
              {idx + 1}
            </div>
          ))}
        </div>
      </div>

      {/* 5. Personal Milestones & Achievements */}
      <div className="bg-white p-6 rounded-3xl border border-cream-300 shadow-soft-sm space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-ink-900 flex items-center gap-2">
            <Award className="w-4 h-4 text-lavender-700" />
            Kazanılan Rozetler & Dönüm Noktaları
          </h2>
          <span className="text-xs text-ink-500">{milestones.length} kazanım</span>
        </div>

        {milestones.length === 0 ? (
          <div className="py-6 text-center space-y-1 text-xs text-ink-500">
            <Award className="w-6 h-6 text-ink-300 mx-auto mb-1" />
            <p className="font-semibold text-ink-800">İlk rozetini kazanmak üzeresin!</p>
            <p className="text-[11px] text-ink-500">İlk görevini veya odak oturumunu tamamladığında burada görüntülenecek.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {milestones.map(ms => (
              <div
                key={ms.id}
                className="p-4 rounded-2xl bg-cream-50 border border-lavender-200 flex items-start gap-3"
              >
                <div className="p-2.5 rounded-2xl bg-lavender-200 text-lavender-800 shadow-soft-sm">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-ink-900">{ms.title}</h3>
                  <p className="text-[11px] text-ink-600 mt-0.5 leading-relaxed">{ms.description}</p>
                  <span className="text-[10px] text-ink-400 mt-1 block">Açıldı: {ms.unlockedAt}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 6. Personal Growth & Reflection Journal */}
      <div className="bg-white p-6 rounded-3xl border border-cream-300 shadow-soft-sm space-y-4">
        <div className="flex items-center gap-2">
          <Feather className="w-4 h-4 text-pink-700" />
          <h2 className="text-sm font-semibold text-ink-900">Kendime Dair Farkındalıklar & Notlar</h2>
        </div>

        <form onSubmit={handleAddReflection} className="flex gap-2">
          <input
            type="text"
            placeholder="Bugün kendinle gurur duyduğun bir an veya fark ettiğin bir şey..."
            value={reflectionInput}
            onChange={(e) => setReflectionInput(e.target.value)}
            className="flex-1 px-3.5 py-2.5 rounded-2xl bg-cream-50 border border-cream-300 text-xs text-ink-900 focus:outline-none focus:ring-1 focus:ring-lavender-400"
          />
          <button
            type="submit"
            className="px-4 py-2.5 rounded-2xl bg-lavender-200 hover:bg-lavender-300 text-lavender-900 text-xs font-semibold"
          >
            Ekle
          </button>
        </form>

        {reflections.length === 0 ? (
          <p className="text-xs text-ink-400 italic text-center py-4">
            Henüz bir kişisel not eklemedin. Gün içinde fark ettiğin minik bir başarıyı yukarıya yazabilirsin.
          </p>
        ) : (
          <div className="space-y-2 pt-1">
            {reflections.map(r => (
              <div key={r.id} className="p-3.5 rounded-2xl bg-cream-50 border border-cream-200 flex items-start justify-between gap-3 text-xs">
                <p className="text-ink-800 leading-relaxed italic">"{r.text}"</p>
                <span className="text-[10px] text-ink-400 shrink-0">{r.date}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
