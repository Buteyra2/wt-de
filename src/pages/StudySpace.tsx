import React, { useState } from 'react';
import {
  BookOpen,
  Plus,
  Play,
  Clock,
  Sparkles,
  Award,
  ChevronRight,
  Trash2,
  Calendar,
  Layers,
  FileText,
  Target,
  CheckCircle2,
  X
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StudySubject } from '../types';

export const StudySpace: React.FC = () => {
  const {
    subjects,
    studySessions,
    studyNotes,
    addSubject,
    deleteSubject,
    startFocusTimer,
    setCurrentTab,
    addTask,
    addStudyNote,
    deleteStudyNote,
  } = useApp();

  const [newSubjectOpen, setNewSubjectOpen] = useState(false);
  const [newSubjName, setNewSubjName] = useState('');
  const [newSubjGoal, setNewSubjGoal] = useState<number>(3);
  const [newSubjColor, setNewSubjColor] = useState('#EAE5F5');
  const [newSubjDesc, setNewSubjDesc] = useState('');

  // Quick study task state
  const [quickTaskSubjId, setQuickTaskSubjId] = useState<string>('');
  const [quickTaskTitle, setQuickTaskTitle] = useState<string>('');

  // Quick note state
  const [noteModalOpen, setNoteModalOpen] = useState(false);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [noteSubjId, setNoteSubjId] = useState('');

  // Total study time calculation
  const totalStudyMinutes = studySessions.reduce((acc, s) => acc + s.durationMinutes, 0);
  const totalHours = Math.floor(totalStudyMinutes / 60);
  const remainingMins = totalStudyMinutes % 60;

  const handleCreateSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubjName.trim()) return;
    addSubject({
      name: newSubjName.trim(),
      goalHoursPerWeek: Number(newSubjGoal) || 3,
      color: newSubjColor,
      icon: 'BookOpen',
      description: newSubjDesc.trim(),
    });
    setNewSubjName('');
    setNewSubjDesc('');
    setNewSubjectOpen(false);
  };

  const handleCreateStudyTask = (subject: StudySubject) => {
    if (!quickTaskTitle.trim()) return;
    addTask({
      title: `${subject.name}: ${quickTaskTitle.trim()}`,
      category: 'study',
      priority: 'medium',
      dueDate: new Date().toISOString().split('T')[0],
      subtasks: [],
    });
    setQuickTaskTitle('');
    setQuickTaskSubjId('');
  };

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim()) return;
    const foundSubj = subjects.find(s => s.id === noteSubjId);
    addStudyNote({
      title: noteTitle.trim(),
      content: noteContent.trim(),
      subjectId: noteSubjId || undefined,
      subjectName: foundSubj?.name,
    });
    setNoteTitle('');
    setNoteContent('');
    setNoteModalOpen(false);
  };

  const pastelOptions = [
    { label: 'Lavanta', hex: '#EAE5F5' },
    { label: 'Adaçayı', hex: '#E5EDE5' },
    { label: 'Pastel Mavi', hex: '#E5ECF5' },
    { label: 'Pudra Pembe', hex: '#F4E4E8' },
  ];

  return (
    <div className="space-y-6 pb-24 max-w-4xl mx-auto">
      {/* 1. Header Banner */}
      <div className="bg-gradient-to-br from-softblue-50 via-cream-100 to-lavender-50 p-6 sm:p-8 rounded-4xl border border-softblue-200 shadow-soft-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-white/80 text-softblue-800 shadow-soft-sm">
              <BookOpen className="w-5 h-5" />
            </span>
            <h1 className="font-serif text-2xl font-semibold text-ink-900">Çalışma Alanım</h1>
          </div>
          <p className="text-xs text-ink-600 mt-1 max-w-lg leading-relaxed">
            Derslerini, konularını ve odak hedeflerini baskı hissetmeden organize et. Her 15 dakika değerlidir.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => setNoteModalOpen(true)}
            className="px-4 py-2.5 rounded-2xl bg-white hover:bg-cream-100 text-ink-800 text-xs font-medium border border-cream-300 flex items-center gap-1.5 shadow-soft-sm transition-all"
          >
            <FileText className="w-3.5 h-3.5 text-lavender-700" />
            <span>Not Ekle</span>
          </button>

          <button
            onClick={() => setNewSubjectOpen(true)}
            className="px-4 py-2.5 rounded-2xl bg-softblue-200 hover:bg-softblue-300 text-softblue-900 text-xs font-semibold flex items-center gap-2 shadow-soft-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Yeni Ders</span>
          </button>
        </div>
      </div>

      {/* 2. Overview Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white p-4 rounded-3xl border border-cream-300 shadow-soft-sm">
          <span className="text-[10px] font-semibold text-ink-500 uppercase tracking-wider">Toplam Süre</span>
          <p className="text-lg font-bold text-ink-900 mt-1">
            {totalHours} sa {remainingMins} dk
          </p>
          <span className="text-[10px] text-sage-700 font-medium">Kayıtlı birikim 🌱</span>
        </div>

        <div className="bg-white p-4 rounded-3xl border border-cream-300 shadow-soft-sm">
          <span className="text-[10px] font-semibold text-ink-500 uppercase tracking-wider">Oturum Sayısı</span>
          <p className="text-lg font-bold text-ink-900 mt-1">
            {studySessions.length} Seans
          </p>
          <span className="text-[10px] text-lavender-800 font-medium">Sakin ritim ✨</span>
        </div>

        <div className="bg-white p-4 rounded-3xl border border-cream-300 shadow-soft-sm">
          <span className="text-[10px] font-semibold text-ink-500 uppercase tracking-wider">Aktif Dersler</span>
          <p className="text-lg font-bold text-ink-900 mt-1">
            {subjects.length} Konu
          </p>
          <span className="text-[10px] text-softblue-700 font-medium">Çalışma alanı</span>
        </div>

        <div className="bg-white p-4 rounded-3xl border border-cream-300 shadow-soft-sm">
          <span className="text-[10px] font-semibold text-ink-500 uppercase tracking-wider">Hızlı Başlat</span>
          <button
            onClick={() => {
              startFocusTimer(25);
              setCurrentTab('focus');
            }}
            className="w-full mt-1.5 py-1.5 px-2.5 rounded-xl bg-lavender-200 hover:bg-lavender-300 text-lavender-900 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-soft-sm"
          >
            <Play className="w-3 h-3 fill-current" />
            25 Dk Odak
          </button>
        </div>
      </div>

      {/* 3. Subjects & Courses Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-ink-900">Derslerim ve Konular</h2>
          <span className="text-xs text-ink-500">{subjects.length} ders</span>
        </div>

        {subjects.length === 0 ? (
          <div className="bg-white p-8 rounded-4xl border border-cream-300 text-center space-y-2">
            <BookOpen className="w-8 h-8 text-ink-300 mx-auto" />
            <p className="text-xs font-semibold text-ink-800">Henüz kayıtlı bir dersin yok.</p>
            <p className="text-[11px] text-ink-500 max-w-sm mx-auto">
              Takip etmek istediğin bir ders veya ilgi alanı ekleyerek başlayabilirsin.
            </p>
            <button
              onClick={() => setNewSubjectOpen(true)}
              className="mt-2 px-4 py-2 rounded-2xl bg-lavender-200 hover:bg-lavender-300 text-lavender-900 text-xs font-semibold"
            >
              Ders Ekle
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {subjects.map(subject => {
              const subjectSessions = studySessions.filter(s => s.subjectId === subject.id);
              const subjectMins = subjectSessions.reduce((acc, s) => acc + s.durationMinutes, 0);
              const goalMinutes = subject.goalHoursPerWeek * 60;
              const progressPercent = goalMinutes > 0 ? Math.min(100, Math.round((subjectMins / goalMinutes) * 100)) : 0;

              return (
                <div
                  key={subject.id}
                  className="bg-white p-5 rounded-3xl border border-cream-300 shadow-soft-sm flex flex-col justify-between transition-all hover:border-lavender-300"
                >
                  <div>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2.5">
                        <div
                          className="w-9 h-9 rounded-2xl flex items-center justify-center font-semibold text-sm shadow-soft-sm"
                          style={{ backgroundColor: subject.color }}
                        >
                          <BookOpen className="w-4 h-4 text-ink-800" />
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-ink-900">{subject.name}</h3>
                          <p className="text-[11px] text-ink-500">Haftalık Hedef: {subject.goalHoursPerWeek} saat</p>
                        </div>
                      </div>
                      <button
                        onClick={() => deleteSubject(subject.id)}
                        className="text-ink-300 hover:text-pink-700 p-1 rounded-lg"
                        title="Dersi sil"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {subject.description && (
                      <p className="text-xs text-ink-600 mt-3 leading-relaxed">
                        {subject.description}
                      </p>
                    )}

                    {/* Progress bar */}
                    <div className="mt-4 pt-3 border-t border-cream-200">
                      <div className="flex items-center justify-between text-[11px] mb-1.5">
                        <span className="text-ink-600">Tamamlanan: {subjectMins} dk</span>
                        <span className="font-semibold text-ink-800">%{progressPercent}</span>
                      </div>
                      <div className="w-full bg-cream-200 rounded-full h-2 overflow-hidden">
                        <div
                          className="h-2 rounded-full transition-all duration-500"
                          style={{
                            width: `${progressPercent}%`,
                            backgroundColor: subject.color === '#EAE5F5' ? '#A795CC' : '#8FA88F',
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Subject Action Footer */}
                  <div className="mt-4 pt-3 border-t border-cream-200 flex items-center justify-between gap-2">
                    <button
                      onClick={() => {
                        startFocusTimer(25, undefined, subject.id);
                        setCurrentTab('focus');
                      }}
                      className="flex-1 py-2 px-3 rounded-xl bg-cream-100 hover:bg-lavender-100 text-ink-800 hover:text-lavender-900 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      Odaklanmaya Başla
                    </button>

                    <button
                      onClick={() => setQuickTaskSubjId(quickTaskSubjId === subject.id ? '' : subject.id)}
                      className="py-2 px-3 rounded-xl bg-white border border-cream-300 text-ink-700 text-xs font-medium hover:bg-cream-100 transition-colors"
                    >
                      + Görev
                    </button>
                  </div>

                  {/* Inline task input if toggled */}
                  {quickTaskSubjId === subject.id && (
                    <div className="mt-3 p-3 bg-cream-50 rounded-2xl border border-cream-300 flex gap-2">
                      <input
                        type="text"
                        placeholder={`${subject.name} için görev yaz...`}
                        value={quickTaskTitle}
                        onChange={(e) => setQuickTaskTitle(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleCreateStudyTask(subject);
                          }
                        }}
                        className="flex-1 px-3 py-1.5 rounded-xl bg-white border border-cream-300 text-xs text-ink-900 focus:outline-none focus:ring-1 focus:ring-lavender-400"
                      />
                      <button
                        onClick={() => handleCreateStudyTask(subject)}
                        className="px-3 py-1.5 rounded-xl bg-lavender-200 text-lavender-900 text-xs font-medium hover:bg-lavender-300"
                      >
                        Ekle
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 4. Study Notes Repository */}
      <div className="bg-white p-6 rounded-3xl border border-cream-300 shadow-soft-sm space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-cream-200">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-softblue-700" />
            <h2 className="text-sm font-semibold text-ink-900">Çalışma Notları</h2>
          </div>
          <button
            onClick={() => setNoteModalOpen(true)}
            className="text-xs text-lavender-800 font-semibold hover:underline"
          >
            + Yeni Not
          </button>
        </div>

        {studyNotes.length === 0 ? (
          <p className="text-xs text-ink-400 italic py-4 text-center">
            Henüz kayıtlı bir çalışma notun yok. Derslerde aklına takılanları buraya kaydedebilirsin.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {studyNotes.map(n => (
              <div key={n.id} className="p-3.5 rounded-2xl bg-cream-50 border border-cream-200 space-y-1 relative group">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-semibold text-ink-900">{n.title}</h4>
                  <button
                    onClick={() => deleteStudyNote(n.id)}
                    className="text-ink-300 hover:text-pink-700 p-1"
                    title="Notu sil"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
                {n.subjectName && (
                  <span className="text-[10px] text-lavender-800 font-medium bg-lavender-100 px-2 py-0.5 rounded-full inline-block">
                    {n.subjectName}
                  </span>
                )}
                <p className="text-xs text-ink-700 leading-relaxed pt-1 whitespace-pre-wrap">{n.content}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 5. Study Session History Log (With Empathetic Empty State!) */}
      <div className="bg-white p-6 rounded-3xl border border-cream-300 shadow-soft-sm">
        <h2 className="text-sm font-semibold text-ink-900 mb-3 flex items-center gap-2">
          <Clock className="w-4 h-4 text-lavender-700" />
          Tamamlanan Çalışma Seansları & Yansımalar
        </h2>

        {studySessions.length === 0 ? (
          <div className="py-6 text-center space-y-1">
            <Clock className="w-6 h-6 text-ink-300 mx-auto mb-1" />
            <p className="text-xs font-semibold text-ink-800">Çalışma geçmişin burada görünecek.</p>
            <p className="text-[11px] text-ink-400">
              Odak Modunu başlattığında tamamlanan seansların buraya otomatik olarak kaydedilir 🌱
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {studySessions.map(session => (
              <div
                key={session.id}
                className="p-4 rounded-2xl bg-cream-50 border border-cream-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-ink-900">{session.subjectName}</span>
                    <span className="text-[10px] bg-lavender-100 text-lavender-800 font-semibold px-2 py-0.5 rounded-full">
                      {session.durationMinutes} dakika
                    </span>
                    <span className="text-[10px] text-ink-400">{session.timestamp}</span>
                  </div>
                  <p className="text-xs text-ink-700 mt-1">
                    <span className="font-medium text-ink-900">Yapılan:</span> {session.accomplished}
                  </p>
                  {session.reflection && (
                    <p className="text-[11px] text-ink-500 italic mt-0.5">
                      💬 "{session.reflection}"
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 6. Add Subject Modal */}
      {newSubjectOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-ink-900/30 backdrop-blur-sm"
            onClick={() => setNewSubjectOpen(false)}
          />
          <div className="relative w-full max-w-md bg-cream-50 rounded-4xl p-6 shadow-soft-lg border border-lavender-200 z-10 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-cream-300">
              <h3 className="text-sm font-semibold text-ink-900">Yeni Ders / Konu Ekle</h3>
              <button
                onClick={() => setNewSubjectOpen(false)}
                className="p-1 rounded-full text-ink-400 hover:text-ink-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateSubject} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">Ders / Alan Adı</label>
                <input
                  type="text"
                  placeholder="örn: Biyoloji, Matematik, Kodlama..."
                  value={newSubjName}
                  onChange={(e) => setNewSubjName(e.target.value)}
                  required
                  autoFocus
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-lavender-200 text-xs text-ink-900"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">Açıklama</label>
                <input
                  type="text"
                  placeholder="örn: Vize konuları ve kavram haritaları"
                  value={newSubjDesc}
                  onChange={(e) => setNewSubjDesc(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-cream-300 text-xs text-ink-900"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">
                  Haftalık Hedef Süre (Saat)
                </label>
                <input
                  type="number"
                  min="1"
                  max="40"
                  value={newSubjGoal}
                  onChange={(e) => setNewSubjGoal(Number(e.target.value))}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-cream-300 text-xs text-ink-900"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">Renk Seçimi</label>
                <div className="grid grid-cols-4 gap-2">
                  {pastelOptions.map(p => (
                    <button
                      key={p.hex}
                      type="button"
                      onClick={() => setNewSubjColor(p.hex)}
                      className={`py-2 px-1 rounded-xl text-[11px] font-medium border text-center transition-all ${
                        newSubjColor === p.hex
                          ? 'ring-2 ring-lavender-500 font-semibold'
                          : 'border-cream-300'
                      }`}
                      style={{ backgroundColor: p.hex }}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setNewSubjectOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs text-ink-600 hover:bg-cream-200"
                >
                  Vazgeç
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-lavender-300 hover:bg-lavender-400 text-lavender-900"
                >
                  Dersi Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 7. Add Note Modal */}
      {noteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-ink-900/30 backdrop-blur-sm"
            onClick={() => setNoteModalOpen(false)}
          />
          <div className="relative w-full max-w-md bg-cream-50 rounded-4xl p-6 shadow-soft-lg border border-lavender-200 z-10 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-cream-300">
              <h3 className="text-sm font-semibold text-ink-900">Yeni Çalışma Notu</h3>
              <button onClick={() => setNoteModalOpen(false)} className="p-1 rounded-full text-ink-400 hover:text-ink-700">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateNote} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">Not Başlığı</label>
                <input
                  type="text"
                  placeholder="örn: Hücre döngüsü kritik noktaları"
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  required
                  autoFocus
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-lavender-200 text-xs text-ink-900"
                />
              </div>

              {subjects.length > 0 && (
                <div>
                  <label className="block text-xs font-medium text-ink-700 mb-1">İlgili Ders (İsteğe bağlı)</label>
                  <select
                    value={noteSubjId}
                    onChange={(e) => setNoteSubjId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-cream-300 text-xs text-ink-800"
                  >
                    <option value="">Genel Not</option>
                    {subjects.map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">Not İçeriği</label>
                <textarea
                  rows={4}
                  placeholder="Önemli formüller, kavramlar veya hatırlanacak noktalar..."
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  required
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-cream-300 text-xs text-ink-900"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setNoteModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs text-ink-600 hover:bg-cream-200"
                >
                  Vazgeç
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-lavender-300 hover:bg-lavender-400 text-lavender-900"
                >
                  Notu Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
