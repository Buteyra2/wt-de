import {
  Task,
  StudySubject,
  StudySession,
  Habit,
  MoodCheckin,
  BrainDumpItem,
  Post,
  UserProfile,
  Milestone
} from '../types';

export const initialProfile: UserProfile = {
  id: 'current-user',
  email: '',
  firstName: '',
  lastName: '',
  displayName: 'Sevgili Kullanıcı',
  username: 'kullanici',
  bio: 'Mindora ile sakin, dengeli ve kendi ritmimde bir yaşam yolculuğundayım 🌿',
  avatarUrl: '',
  interests: ['Sakin Yaşam', 'Odak', 'Kişisel Gelişim'],
  joinedDate: new Date().toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' }),
  isPrivate: true,
  following: [],
  followersCount: 0,
  focusGoalDailyMinutes: 60,
};

// Clean initial states: No fake tasks, no fake sessions, no fake habits!
// Everything is created authentically by the user.
export const initialTasks: Task[] = [];

export const initialSubjects: StudySubject[] = [
  {
    id: 'subj-default-1',
    name: 'Kişisel Gelişim & Okuma',
    color: '#EAE5F5',
    icon: 'BookOpen',
    goalHoursPerWeek: 3,
    description: 'Sakin okumalar ve ilgi alanlarına dair araştırmalar.',
  },
  {
    id: 'subj-default-2',
    name: 'Günlük Yaşam & Beceriler',
    color: '#E5EDE5',
    icon: 'Sparkles',
    goalHoursPerWeek: 2,
    description: 'Rutinler, ev yönetimi ve pratik yaşam becerileri.',
  },
];

export const initialSessions: StudySession[] = [];
export const initialHabits: Habit[] = [];
export const initialMoodCheckins: MoodCheckin[] = [];
export const initialBrainDump: BrainDumpItem[] = [];
export const initialPosts: Post[] = [];

export const initialMilestones: Milestone[] = [];
