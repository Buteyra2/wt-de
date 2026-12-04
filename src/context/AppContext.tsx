import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Task,
  StudySubject,
  StudySession,
  StudyNote,
  Habit,
  MoodCheckin,
  BrainDumpItem,
  Post,
  UserProfile,
  Milestone,
  TaskCategory,
  TaskPriority,
  ActivityTemplate,
  UserTemplateProgress
} from '../types';
import {
  initialProfile,
  initialTasks,
  initialSubjects,
  initialSessions,
  initialHabits,
  initialMoodCheckins,
  initialBrainDump,
  initialPosts,
  initialMilestones
} from '../data/initialData';
import { defaultActivityTemplates } from '../data/activityTemplates';
import { soundEngine } from '../utils/audio';
import { supabase, isSupabaseConfigured, signOutUser, exportAllUserDataAsJson } from '../lib/supabase';
import type { Session, User } from '@supabase/supabase-js';

export type AmbientSoundType = 'none' | 'rain' | 'forest' | 'cafe' | 'white-noise' | 'pink-noise';

interface FocusTimerState {
  isActive: boolean;
  isPaused: boolean;
  totalDurationMinutes: number;
  remainingSeconds: number;
  activeTaskId?: string;
  activeSubjectId?: string;
}

interface AppContextType {
  // Navigation
  currentTab: string;
  setCurrentTab: (tab: string) => void;

  // Network & Connectivity
  isOnline: boolean;

  // Profile & Auth
  profile: UserProfile;
  updateProfile: (updated: Partial<UserProfile>) => void;
  authUser: User | null;
  authSession: Session | null;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  signOutAccount: () => Promise<void>;

  // Tasks
  tasks: Task[];
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'completed' | 'completedAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  toggleTaskComplete: (id: string) => void;
  deleteTask: (id: string) => void;
  moveTaskDate: (id: string, newDate: string) => void;
  toggleSubtask: (taskId: string, subtaskId: string) => void;
  addSubtask: (taskId: string, title: string) => void;
  deleteSubtask: (taskId: string, subtaskId: string) => void;

  // Study
  subjects: StudySubject[];
  studySessions: StudySession[];
  studyNotes: StudyNote[];
  addSubject: (subject: Omit<StudySubject, 'id'>) => void;
  deleteSubject: (id: string) => void;
  addStudySession: (session: Omit<StudySession, 'id' | 'timestamp'>) => void;
  addStudyNote: (note: Omit<StudyNote, 'id' | 'createdAt'>) => void;
  deleteStudyNote: (id: string) => void;

  // Focus Timer
  focusTimer: FocusTimerState;
  startFocusTimer: (minutes: number, taskId?: string, subjectId?: string) => void;
  pauseFocusTimer: () => void;
  resumeFocusTimer: () => void;
  stopFocusTimer: () => void;
  completeFocusSession: (accomplished: string, reflection?: string) => void;

  // Ambient Sound
  ambientSound: AmbientSoundType;
  ambientVolume: number;
  setAmbientSound: (sound: AmbientSoundType) => void;
  setAmbientVolume: (vol: number) => void;
  playGentleTone: (tone?: 'task' | 'session' | 'celebration') => void;

  // Habits
  habits: Habit[];
  toggleHabitDay: (habitId: string, dateStr: string) => void;
  addHabit: (habit: Omit<Habit, 'id' | 'history' | 'createdAt'>) => void;
  deleteHabit: (id: string) => void;

  // Mood Checkins
  moodCheckins: MoodCheckin[];
  saveMoodCheckin: (checkin: Omit<MoodCheckin, 'id' | 'timestamp'>) => void;
  todayMoodCheckin?: MoodCheckin;

  // Brain Dump
  brainDump: BrainDumpItem[];
  addBrainDumpItem: (content: string, category: BrainDumpItem['category']) => void;
  deleteBrainDumpItem: (id: string) => void;
  archiveBrainDumpItem: (id: string) => void;
  convertBrainDumpToTask: (id: string, category: TaskCategory, priority: TaskPriority) => void;

  // Activity Templates (30 Categories & Custom)
  activityTemplates: ActivityTemplate[];
  activeTemplateProgress: UserTemplateProgress | null;
  startTemplate: (templateId: string) => void;
  toggleTemplateStep: (stepId: string) => void;
  pauseTemplate: () => void;
  resumeTemplate: () => void;
  resetTemplate: () => void;
  addCustomTemplate: (template: Omit<ActivityTemplate, 'id' | 'isCustom'>) => void;
  deleteCustomTemplate: (templateId: string) => void;

  // Social & Posts
  posts: Post[];
  addPost: (content: string, tag?: string, imageUrl?: string, badge?: string) => void;
  deletePost: (id: string) => void;
  toggleLikePost: (id: string) => void;
  addCommentToPost: (postId: string, content: string) => void;

  // Milestones
  milestones: Milestone[];

  // Toast
  toastMessage: string | null;
  showToast: (msg: string) => void;

  // Quick Action
  quickAddOpen: boolean;
  setQuickAddOpen: (open: boolean) => void;

  // Data Privacy & Export
  exportMyData: () => void;
  purgeMyData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
  profile: 'mindora_profile_v3',
  tasks: 'mindora_tasks_v3',
  subjects: 'mindora_subjects_v3',
  sessions: 'mindora_sessions_v3',
  notes: 'mindora_notes_v3',
  habits: 'mindora_habits_v3',
  mood: 'mindora_mood_v3',
  brainDump: 'mindora_braindump_v3',
  customTemplates: 'mindora_custom_templates_v3',
  templateProgress: 'mindora_template_progress_v3',
  posts: 'mindora_posts_v3',
  milestones: 'mindora_milestones_v3',
  focusState: 'mindora_focus_timer_v3',
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [quickAddOpen, setQuickAddOpen] = useState<boolean>(false);
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Online / Offline tracking
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => { setIsOnline(true); showToast('İnternet bağlantısı sağlandı 🌿'); };
    const handleOffline = () => { setIsOnline(false); showToast('Çevrimdışı moddasınız. Veriler cihazınızda saklanıyor.'); };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Supabase Auth State
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authSession, setAuthSession] = useState<Session | null>(null);

  useEffect(() => {
    if (!supabase) return;

    supabase.auth.getSession().then(({ data: { session } }) => {
      setAuthSession(session);
      setAuthUser(session?.user ?? null);
      if (session?.user?.email) {
        setProfile(prev => ({ ...prev, email: session.user.email, id: session.user.id }));
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthSession(session);
      setAuthUser(session?.user ?? null);
      if (session?.user?.email) {
        setProfile(prev => ({ ...prev, email: session.user.email, id: session.user.id }));
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // Load state from local storage or fallback to clean defaults
  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.profile);
      return saved ? JSON.parse(saved) : initialProfile;
    } catch {
      return initialProfile;
    }
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.tasks);
      return saved ? JSON.parse(saved) : initialTasks;
    } catch {
      return initialTasks;
    }
  });

  const [subjects, setSubjects] = useState<StudySubject[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.subjects);
      return saved ? JSON.parse(saved) : initialSubjects;
    } catch {
      return initialSubjects;
    }
  });

  const [studySessions, setStudySessions] = useState<StudySession[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.sessions);
      return saved ? JSON.parse(saved) : initialSessions;
    } catch {
      return initialSessions;
    }
  });

  const [studyNotes, setStudyNotes] = useState<StudyNote[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.notes);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [habits, setHabits] = useState<Habit[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.habits);
      return saved ? JSON.parse(saved) : initialHabits;
    } catch {
      return initialHabits;
    }
  });

  const [moodCheckins, setMoodCheckins] = useState<MoodCheckin[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.mood);
      return saved ? JSON.parse(saved) : initialMoodCheckins;
    } catch {
      return initialMoodCheckins;
    }
  });

  const [brainDump, setBrainDump] = useState<BrainDumpItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.brainDump);
      return saved ? JSON.parse(saved) : initialBrainDump;
    } catch {
      return initialBrainDump;
    }
  });

  const [posts, setPosts] = useState<Post[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.posts);
      return saved ? JSON.parse(saved) : initialPosts;
    } catch {
      return initialPosts;
    }
  });

  const [milestones, setMilestones] = useState<Milestone[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.milestones);
      return saved ? JSON.parse(saved) : initialMilestones;
    } catch {
      return initialMilestones;
    }
  });

  // Custom activity templates added by user
  const [customTemplates, setCustomTemplates] = useState<ActivityTemplate[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.customTemplates);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Active template progress (preserves uncompleted steps across app reloads!)
  const [activeTemplateProgress, setActiveTemplateProgress] = useState<UserTemplateProgress | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.templateProgress);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Sound & Focus Timer state
  const [ambientSound, setAmbientSoundState] = useState<AmbientSoundType>('none');
  const [ambientVolume, setAmbientVolumeState] = useState<number>(0.35);

  const [focusTimer, setFocusTimer] = useState<FocusTimerState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.focusState);
      if (saved) {
        const parsed = JSON.parse(saved);
        // If it was running when user left, resume or pause safely
        return { ...parsed, isPaused: true };
      }
    } catch {
      // Fallback
    }
    return {
      isActive: false,
      isPaused: false,
      totalDurationMinutes: 25,
      remainingSeconds: 25 * 60,
    };
  });

  // Persistence effects
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile)); }, [profile]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.subjects, JSON.stringify(subjects)); }, [subjects]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.sessions, JSON.stringify(studySessions)); }, [studySessions]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(studyNotes)); }, [studyNotes]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.habits, JSON.stringify(habits)); }, [habits]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.mood, JSON.stringify(moodCheckins)); }, [moodCheckins]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.brainDump, JSON.stringify(brainDump)); }, [brainDump]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.customTemplates, JSON.stringify(customTemplates)); }, [customTemplates]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.templateProgress, JSON.stringify(activeTemplateProgress)); }, [activeTemplateProgress]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.posts, JSON.stringify(posts)); }, [posts]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.milestones, JSON.stringify(milestones)); }, [milestones]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.focusState, JSON.stringify(focusTimer)); }, [focusTimer]);

  // Focus timer countdown tick
  useEffect(() => {
    if (!focusTimer.isActive || focusTimer.isPaused) return;

    const timer = setInterval(() => {
      setFocusTimer(prev => {
        if (prev.remainingSeconds <= 1) {
          clearInterval(timer);
          soundEngine.playGentleChime('celebration');
          confetti({
            particleCount: 40,
            spread: 50,
            origin: { y: 0.6 },
            colors: ['#EAE5F5', '#F4E4E8', '#E5EDE5', '#DDD5ED'],
          });
          return {
            ...prev,
            isActive: false,
            remainingSeconds: 0,
          };
        }
        return {
          ...prev,
          remainingSeconds: prev.remainingSeconds - 1,
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [focusTimer.isActive, focusTimer.isPaused]);

  // Toast
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(prev => (prev === msg ? null : prev));
    }, 3200);
  };

  // Sound handler
  const setAmbientSound = (sound: AmbientSoundType) => {
    setAmbientSoundState(sound);
    if (sound === 'none') {
      soundEngine.stopAmbient();
    } else {
      soundEngine.playAmbient(sound, ambientVolume);
    }
  };

  const setAmbientVolume = (vol: number) => {
    setAmbientVolumeState(vol);
    soundEngine.setVolume(vol);
  };

  const playGentleTone = (tone: 'task' | 'session' | 'celebration' = 'task') => {
    soundEngine.playGentleChime(tone);
  };

  // Focus controls
  const startFocusTimer = (minutes: number, taskId?: string, subjectId?: string) => {
    setFocusTimer({
      isActive: true,
      isPaused: false,
      totalDurationMinutes: minutes,
      remainingSeconds: minutes * 60,
      activeTaskId: taskId,
      activeSubjectId: subjectId,
    });
    showToast(`🌸 ${minutes} dakikalık sakin odak seansı başladı.`);
  };

  const pauseFocusTimer = () => {
    setFocusTimer(prev => ({ ...prev, isPaused: true }));
  };

  const resumeFocusTimer = () => {
    setFocusTimer(prev => ({ ...prev, isPaused: false }));
  };

  const stopFocusTimer = () => {
    setFocusTimer(prev => ({
      ...prev,
      isActive: false,
      isPaused: false,
      remainingSeconds: prev.totalDurationMinutes * 60,
    }));
  };

  const completeFocusSession = (accomplished: string, reflection?: string) => {
    const elapsedMinutes = Math.max(
      1,
      Math.round((focusTimer.totalDurationMinutes * 60 - focusTimer.remainingSeconds) / 60)
    );
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    const timeStr = now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });

    let subjectName = 'Genel Odak';
    if (focusTimer.activeSubjectId) {
      const found = subjects.find(s => s.id === focusTimer.activeSubjectId);
      if (found) subjectName = found.name;
    }

    const newSession: StudySession = {
      id: `sess-${Date.now()}`,
      userId: profile.id,
      subjectId: focusTimer.activeSubjectId || 'general',
      subjectName,
      durationMinutes: elapsedMinutes,
      date: todayStr,
      timestamp: `${todayStr} ${timeStr}`,
      accomplished: accomplished || 'Odak oturumu tamamlandı.',
      reflection: reflection || '',
      taskId: focusTimer.activeTaskId,
    };

    setStudySessions(prev => [newSession, ...prev]);

    // Mark task completed if linked
    if (focusTimer.activeTaskId) {
      toggleTaskComplete(focusTimer.activeTaskId);
    }

    stopFocusTimer();
    showToast(`🌱 Tebrikler! ${elapsedMinutes} dakikalık çalışma kaydedildi.`);
    confetti({
      particleCount: 50,
      spread: 60,
      colors: ['#EAE5F5', '#F4E4E8', '#E5EDE5', '#B8CBB8'],
    });
  };

  // Task actions
  const addTask = (data: Omit<Task, 'id' | 'createdAt' | 'completed' | 'completedAt'>) => {
    const newTask: Task = {
      ...data,
      id: `task-${Date.now()}`,
      userId: profile.id,
      createdAt: new Date().toISOString(),
      completed: false,
    };
    setTasks(prev => [newTask, ...prev]);
    showToast('✨ Yeni görev listenize eklendi.');
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, ...updates } : t)));
    showToast('Görev güncellendi.');
  };

  const toggleTaskComplete = (id: string) => {
    setTasks(prev =>
      prev.map(t => {
        if (t.id === id) {
          const nextState = !t.completed;
          if (nextState) {
            playGentleTone('task');
            confetti({
              particleCount: 25,
              spread: 40,
              origin: { y: 0.7 },
              colors: ['#EAE5F5', '#E5EDE5', '#F4E4E8'],
            });
          }
          return {
            ...t,
            completed: nextState,
            completedAt: nextState ? new Date().toISOString() : undefined,
            subtasks: nextState
              ? t.subtasks.map(st => ({ ...st, completed: true }))
              : t.subtasks,
          };
        }
        return t;
      })
    );
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    showToast('Görev kaldırıldı.');
  };

  const moveTaskDate = (id: string, newDate: string) => {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, dueDate: newDate } : t)));
    showToast(`Görev ${newDate} tarihine aktarıldı.`);
  };

  const toggleSubtask = (taskId: string, subtaskId: string) => {
    setTasks(prev =>
      prev.map(t => {
        if (t.id === taskId) {
          const updatedSubtasks = t.subtasks.map(st =>
            st.id === subtaskId ? { ...st, completed: !st.completed } : st
          );
          const allCompleted = updatedSubtasks.length > 0 && updatedSubtasks.every(st => st.completed);
          if (allCompleted && !t.completed) {
            playGentleTone('task');
          }
          return {
            ...t,
            subtasks: updatedSubtasks,
            completed: allCompleted ? true : t.completed,
          };
        }
        return t;
      })
    );
  };

  const addSubtask = (taskId: string, title: string) => {
    if (!title.trim()) return;
    setTasks(prev =>
      prev.map(t => {
        if (t.id === taskId) {
          const newSubtask = {
            id: `st-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
            title: title.trim(),
            completed: false,
          };
          return {
            ...t,
            subtasks: [...t.subtasks, newSubtask],
          };
        }
        return t;
      })
    );
  };

  const deleteSubtask = (taskId: string, subtaskId: string) => {
    setTasks(prev =>
      prev.map(t => {
        if (t.id === taskId) {
          return {
            ...t,
            subtasks: t.subtasks.filter(st => st.id !== subtaskId),
          };
        }
        return t;
      })
    );
  };

  // Subjects & Study Notes
  const addSubject = (data: Omit<StudySubject, 'id'>) => {
    const newSubject: StudySubject = {
      ...data,
      id: `subj-${Date.now()}`,
      userId: profile.id,
    };
    setSubjects(prev => [...prev, newSubject]);
    showToast(`📚 "${data.name}" dersi eklendi.`);
  };

  const deleteSubject = (id: string) => {
    setSubjects(prev => prev.filter(s => s.id !== id));
    showToast('Ders kaldırıldı.');
  };

  const addStudySession = (sessionData: Omit<StudySession, 'id' | 'timestamp'>) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    const newSession: StudySession = {
      ...sessionData,
      id: `sess-${Date.now()}`,
      userId: profile.id,
      timestamp: `${sessionData.date} ${timeStr}`,
    };
    setStudySessions(prev => [newSession, ...prev]);
    showToast('🌿 Çalışma oturumu kaydedildi.');
  };

  const addStudyNote = (noteData: Omit<StudyNote, 'id' | 'createdAt'>) => {
    const newNote: StudyNote = {
      ...noteData,
      id: `note-${Date.now()}`,
      userId: profile.id,
      createdAt: new Date().toISOString(),
    };
    setStudyNotes(prev => [newNote, ...prev]);
    showToast('Çalışma notu kaydedildi 📝');
  };

  const deleteStudyNote = (id: string) => {
    setStudyNotes(prev => prev.filter(n => n.id !== id));
    showToast('Not silindi.');
  };

  // Habits
  const toggleHabitDay = (habitId: string, dateStr: string) => {
    setHabits(prev =>
      prev.map(h => {
        if (h.id === habitId) {
          const current = Boolean(h.history[dateStr]);
          const next = !current;
          if (next) {
            playGentleTone('task');
          }
          return {
            ...h,
            history: {
              ...h.history,
              [dateStr]: next,
            },
          };
        }
        return h;
      })
    );
  };

  const addHabit = (data: Omit<Habit, 'id' | 'history' | 'createdAt'>) => {
    const newHabit: Habit = {
      ...data,
      id: `habit-${Date.now()}`,
      userId: profile.id,
      history: {},
      createdAt: new Date().toISOString(),
    };
    setHabits(prev => [...prev, newHabit]);
    showToast(`🌱 Yeni alışkanlık: "${data.title}" eklendi.`);
  };

  const deleteHabit = (id: string) => {
    setHabits(prev => prev.filter(h => h.id !== id));
    showToast('Alışkanlık silindi.');
  };

  // Mood
  const todayStr = new Date().toISOString().split('T')[0];
  const todayMoodCheckin = moodCheckins.find(m => m.date === todayStr);

  const saveMoodCheckin = (data: Omit<MoodCheckin, 'id' | 'timestamp'>) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    const newCheckin: MoodCheckin = {
      ...data,
      id: `mood-${Date.now()}`,
      userId: profile.id,
      timestamp: `${data.date} ${timeStr}`,
    };
    setMoodCheckins(prev => [newCheckin, ...prev.filter(m => m.date !== data.date)]);
    showToast('🌸 Günlük duygu ve enerjin kaydedildi. Kendine nazik ol.');
  };

  // Brain Dump
  const addBrainDumpItem = (content: string, category: BrainDumpItem['category']) => {
    if (!content.trim()) return;
    const now = new Date();
    const newItem: BrainDumpItem = {
      id: `bd-${Date.now()}`,
      userId: profile.id,
      content: content.trim(),
      category,
      createdAt: `${now.toISOString().split('T')[0]} ${now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}`,
      isArchived: false,
    };
    setBrainDump(prev => [newItem, ...prev]);
    showToast('Düşünce zihninden kağıda nazikçe döküldü 🍃');
  };

  const deleteBrainDumpItem = (id: string) => {
    setBrainDump(prev => prev.filter(item => item.id !== id));
    showToast('Not silindi.');
  };

  const archiveBrainDumpItem = (id: string) => {
    setBrainDump(prev =>
      prev.map(item => (item.id === id ? { ...item, isArchived: !item.isArchived } : item))
    );
  };

  const convertBrainDumpToTask = (id: string, category: TaskCategory, priority: TaskPriority) => {
    const item = brainDump.find(b => b.id === id);
    if (!item) return;

    addTask({
      title: item.content,
      category,
      priority,
      dueDate: todayStr,
      subtasks: [],
    });

    archiveBrainDumpItem(id);
    showToast('✅ Düşünce yapılacaklar listesine aktarıldı!');
  };

  // Activity Templates (Section 8: 30 Categories + Custom Templates)
  const allTemplates = [...defaultActivityTemplates, ...customTemplates];

  const startTemplate = (templateId: string) => {
    const found = allTemplates.find(t => t.id === templateId);
    if (!found) return;

    const progress: UserTemplateProgress = {
      id: `prog-${Date.now()}`,
      templateId: found.id,
      templateTitle: found.title,
      currentStepIndex: 0,
      steps: found.steps.map(s => ({ ...s, completed: false })),
      isPaused: false,
      startedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setActiveTemplateProgress(progress);
    playGentleTone('task');
    showToast(`"${found.title}" şablonu başlatıldı. Sadece ilk adıma odaklanıyoruz 🌱`);
  };

  const toggleTemplateStep = (stepId: string) => {
    if (!activeTemplateProgress) return;

    const updatedSteps = activeTemplateProgress.steps.map(s =>
      s.id === stepId ? { ...s, completed: !s.completed } : s
    );

    const nextUnfinishedIdx = updatedSteps.findIndex(s => !s.completed);
    const newIdx = nextUnfinishedIdx === -1 ? updatedSteps.length : nextUnfinishedIdx;

    playGentleTone('task');
    confetti({
      particleCount: 25,
      spread: 45,
      colors: ['#EAE5F5', '#F4E4E8', '#E5EDE5'],
    });

    setActiveTemplateProgress({
      ...activeTemplateProgress,
      steps: updatedSteps,
      currentStepIndex: newIdx,
      updatedAt: new Date().toISOString(),
    });
  };

  const pauseTemplate = () => {
    if (!activeTemplateProgress) return;
    setActiveTemplateProgress({
      ...activeTemplateProgress,
      isPaused: true,
      updatedAt: new Date().toISOString(),
    });
    showToast('Aktivite duraklatıldı. Adımların kaybolmadan burada bekliyor.');
  };

  const resumeTemplate = () => {
    if (!activeTemplateProgress) return;
    setActiveTemplateProgress({
      ...activeTemplateProgress,
      isPaused: false,
      updatedAt: new Date().toISOString(),
    });
  };

  const resetTemplate = () => {
    setActiveTemplateProgress(null);
  };

  const addCustomTemplate = (templateData: Omit<ActivityTemplate, 'id' | 'isCustom'>) => {
    const newTmpl: ActivityTemplate = {
      ...templateData,
      id: `tmpl-custom-${Date.now()}`,
      isCustom: true,
      userId: profile.id,
    };
    setCustomTemplates(prev => [newTmpl, ...prev]);
    showToast(`"${templateData.title}" şablonu başarıyla eklendi 📋`);
  };

  const deleteCustomTemplate = (templateId: string) => {
    setCustomTemplates(prev => prev.filter(t => t.id !== templateId));
    showToast('Özel şablon silindi.');
  };

  // Social Posts
  const addPost = (content: string, tag?: string, imageUrl?: string, badge?: string) => {
    if (!content.trim()) return;
    const newPost: Post = {
      id: `post-${Date.now()}`,
      authorId: profile.id,
      authorName: profile.displayName,
      authorUsername: profile.username,
      authorAvatar: profile.avatarUrl,
      content: content.trim(),
      tag,
      imageUrl,
      badge: badge || '🌿 Günlük Paylaşım',
      likes: [],
      comments: [],
      createdAt: 'Az önce',
      isPublic: true,
    };
    setPosts(prev => [newPost, ...prev]);
    showToast('Paylaşımın toplulukla paylaşıldı 🌸');
  };

  const deletePost = (id: string) => {
    setPosts(prev => prev.filter(p => p.id !== id));
    showToast('Paylaşım silindi.');
  };

  const toggleLikePost = (postId: string) => {
    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          const hasLiked = p.likes.includes(profile.id);
          return {
            ...p,
            likes: hasLiked
              ? p.likes.filter(uid => uid !== profile.id)
              : [...p.likes, profile.id],
          };
        }
        return p;
      })
    );
  };

  const addCommentToPost = (postId: string, content: string) => {
    if (!content.trim()) return;
    const newComment = {
      id: `c-${Date.now()}`,
      authorId: profile.id,
      authorName: profile.displayName,
      authorUsername: profile.username,
      authorAvatar: profile.avatarUrl,
      content: content.trim(),
      createdAt: 'Az önce',
    };
    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          return {
            ...p,
            comments: [...p.comments, newComment],
          };
        }
        return p;
      })
    );
    showToast('Yorumun eklendi 💬');
  };

  // Profile update
  const updateProfile = (updated: Partial<UserProfile>) => {
    setProfile(prev => {
      const merged = { ...prev, ...updated };
      // Keep displayName updated if first or last name changes
      if (updated.firstName !== undefined || updated.lastName !== undefined) {
        const full = `${merged.firstName} ${merged.lastName}`.trim();
        merged.displayName = full || merged.username || 'Sevgili Kullanıcı';
      }
      return merged;
    });
    showToast('Profilin güncellendi.');
  };

  // Sign out
  const signOutAccount = async () => {
    await signOutUser();
    setAuthSession(null);
    setAuthUser(null);
    showToast('Oturum kapatıldı. Kişisel veriler kilitlendi.');
  };

  // Export User Data
  const exportMyData = () => {
    exportAllUserDataAsJson({
      profile,
      tasks,
      subjects,
      studySessions,
      studyNotes,
      habits,
      moodCheckins,
      brainDump,
      customTemplates,
      posts,
      milestones,
    });
    showToast('Verilerin JSON formatında cihazına indirildi 💾');
  };

  // Purge / Delete all local data
  const purgeMyData = () => {
    localStorage.clear();
    setProfile(initialProfile);
    setTasks([]);
    setSubjects(initialSubjects);
    setStudySessions([]);
    setStudyNotes([]);
    setHabits([]);
    setMoodCheckins([]);
    setBrainDump([]);
    setCustomTemplates([]);
    setActiveTemplateProgress(null);
    setPosts([]);
    setMilestones([]);
    showToast('Tüm verilerin cihazdan güvenle temizlendi.');
  };

  return (
    <AppContext.Provider
      value={{
        currentTab,
        setCurrentTab,
        isOnline,
        profile,
        updateProfile,
        authUser,
        authSession,
        authModalOpen,
        setAuthModalOpen,
        signOutAccount,
        tasks,
        addTask,
        updateTask,
        toggleTaskComplete,
        deleteTask,
        moveTaskDate,
        toggleSubtask,
        addSubtask,
        deleteSubtask,
        subjects,
        studySessions,
        studyNotes,
        addSubject,
        deleteSubject,
        addStudySession,
        addStudyNote,
        deleteStudyNote,
        focusTimer,
        startFocusTimer,
        pauseFocusTimer,
        resumeFocusTimer,
        stopFocusTimer,
        completeFocusSession,
        ambientSound,
        ambientVolume,
        setAmbientSound,
        setAmbientVolume,
        playGentleTone,
        habits,
        toggleHabitDay,
        addHabit,
        deleteHabit,
        moodCheckins,
        saveMoodCheckin,
        todayMoodCheckin,
        brainDump,
        addBrainDumpItem,
        deleteBrainDumpItem,
        archiveBrainDumpItem,
        convertBrainDumpToTask,
        activityTemplates: allTemplates,
        activeTemplateProgress,
        startTemplate,
        toggleTemplateStep,
        pauseTemplate,
        resumeTemplate,
        resetTemplate,
        addCustomTemplate,
        deleteCustomTemplate,
        posts,
        addPost,
        deletePost,
        toggleLikePost,
        addCommentToPost,
        milestones,
        toastMessage,
        showToast,
        quickAddOpen,
        setQuickAddOpen,
        exportMyData,
        purgeMyData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return ctx;
};
