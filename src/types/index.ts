export type TaskCategory = 'daily' | 'study' | 'personal' | 'habits' | 'other';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  userId?: string;
  title: string;
  description?: string;
  category: TaskCategory;
  priority: TaskPriority;
  dueDate: string; // YYYY-MM-DD
  dueTime?: string; // HH:mm
  completed: boolean;
  completedAt?: string;
  recurring?: 'none' | 'daily' | 'weekly';
  subtasks: Subtask[];
  createdAt: string;
}

export interface StudySubject {
  id: string;
  userId?: string;
  name: string;
  color: string; // pastel hex or tailwind class
  icon: string;
  goalHoursPerWeek: number;
  description?: string;
}

export interface StudySession {
  id: string;
  userId?: string;
  subjectId: string;
  subjectName: string;
  durationMinutes: number;
  date: string; // YYYY-MM-DD
  timestamp: string;
  accomplished: string;
  reflection?: string;
  taskId?: string;
}

export interface StudyNote {
  id: string;
  userId?: string;
  subjectId?: string;
  subjectName?: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt?: string;
}

export interface Habit {
  id: string;
  userId?: string;
  title: string;
  category: string;
  frequency: 'daily' | 'weekdays' | '3days';
  icon: string;
  color: string;
  reminderTime?: string;
  history: Record<string, boolean>; // 'YYYY-MM-DD': true
  createdAt: string;
}

export type MoodType = 'peaceful' | 'calm' | 'focused' | 'energetic' | 'tired' | 'anxious';

export interface MoodCheckin {
  id: string;
  userId?: string;
  date: string; // YYYY-MM-DD
  energyLevel: number; // 1 to 5
  mood: MoodType;
  focusLevel: number; // 1 to 5
  note?: string;
  timestamp: string;
}

export interface BrainDumpItem {
  id: string;
  userId?: string;
  content: string;
  category: 'idea' | 'todo' | 'thought' | 'reminder';
  createdAt: string;
  isArchived: boolean;
}

export interface Comment {
  id: string;
  postId?: string;
  authorId: string;
  authorName: string;
  authorUsername: string;
  authorAvatar?: string;
  content: string;
  createdAt: string;
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorUsername: string;
  authorAvatar?: string;
  content: string;
  tag?: string; // e.g. #ders, #odak, #küçükzafer, #rutin
  likes: string[]; // array of userIds
  comments: Comment[];
  createdAt: string;
  imageUrl?: string;
  badge?: string;
  isPublic?: boolean;
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt: string;
  category: 'focus' | 'tasks' | 'habits' | 'mindfulness';
}

export interface UserProfile {
  id: string;
  email?: string;
  firstName: string;
  lastName: string;
  displayName: string;
  username: string;
  bio: string;
  avatarUrl: string;
  interests: string[];
  joinedDate: string;
  isPrivate: boolean;
  following: string[]; // userIds
  followersCount: number;
  focusGoalDailyMinutes: number;
}

// Section 8: Activity Templates (30 Categories)
export interface TemplateStep {
  id: string;
  title: string;
  description?: string;
  defaultDurationMins?: number;
}

export interface ActivityTemplate {
  id: string;
  categoryId: number; // 1 to 30
  categoryName: string;
  title: string;
  description: string;
  estimatedMinutes?: number;
  steps: TemplateStep[];
  isCustom?: boolean;
  userId?: string;
}

export interface UserTemplateProgress {
  id: string;
  templateId: string;
  templateTitle: string;
  currentStepIndex: number;
  steps: (TemplateStep & { completed: boolean })[];
  isPaused: boolean;
  startedAt: string;
  updatedAt: string;
}

// Section 14: Learning Corner Article
export interface LearningArticle {
  id: string;
  title: string;
  category: 'executive_functions' | 'focus' | 'initiation' | 'time' | 'learning' | 'habits' | 'procrastination' | 'organization';
  categoryLabel: string;
  readTime: string;
  summary: string;
  content: string[];
  practicalTips: string[];
  sources: {
    name: string;
    organization: string;
    url?: string;
  }[];
}

// Section 13: Informative Scientific Tips
export interface InformativeTip {
  id: string;
  topic: string;
  title: string;
  tip: string;
  sourceNote: string;
}
