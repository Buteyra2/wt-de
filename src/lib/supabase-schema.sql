-- ==============================================================================
-- MINDORA — FULL PRODUCTION POSTGRESQL SCHEMA WITH ROW LEVEL SECURITY (RLS)
-- Specifically engineered for Supabase PostgreSQL and Supabase Auth
-- ==============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ------------------------------------------------------------------------------
-- 1. USER PROFILES
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.user_profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  first_name TEXT DEFAULT '',
  last_name TEXT DEFAULT '',
  display_name TEXT NOT NULL,
  username TEXT UNIQUE NOT NULL,
  bio TEXT DEFAULT '',
  avatar_url TEXT DEFAULT '',
  interests TEXT[] DEFAULT ARRAY['Sakin Yaşam', 'Odak', 'Kişisel Gelişim']::TEXT[],
  is_private BOOLEAN DEFAULT true,
  focus_goal_daily_minutes INT DEFAULT 60,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 2. TASKS & SUBTASKS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT DEFAULT '',
  category TEXT NOT NULL CHECK (category IN ('daily', 'study', 'personal', 'habits', 'other')),
  priority TEXT NOT NULL CHECK (priority IN ('low', 'medium', 'high')),
  due_date DATE DEFAULT CURRENT_DATE,
  due_time TEXT DEFAULT NULL,
  completed BOOLEAN DEFAULT false,
  completed_at TIMESTAMPTZ DEFAULT NULL,
  recurring TEXT DEFAULT 'none' CHECK (recurring IN ('none', 'daily', 'weekly')),
  subtasks JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tasks_user_date ON public.tasks (user_id, due_date);

CREATE TABLE IF NOT EXISTS public.subtasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id UUID REFERENCES public.tasks ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  completed BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 3. STUDY SUBJECTS, SESSIONS & NOTES
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.study_subjects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  color TEXT NOT NULL,
  icon TEXT DEFAULT 'BookOpen',
  goal_hours_per_week NUMERIC(4, 1) DEFAULT 3.0,
  description TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.study_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  subject_id UUID REFERENCES public.study_subjects ON DELETE SET NULL,
  subject_name TEXT NOT NULL,
  duration_minutes INT NOT NULL,
  date DATE DEFAULT CURRENT_DATE,
  accomplished TEXT NOT NULL,
  reflection TEXT DEFAULT '',
  task_id UUID REFERENCES public.tasks ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_study_sessions_user_date ON public.study_sessions (user_id, date);

CREATE TABLE IF NOT EXISTS public.study_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  subject_id UUID REFERENCES public.study_subjects ON DELETE SET NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 4. HABITS & COMPLETIONS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.habits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  category TEXT DEFAULT 'Genel',
  frequency TEXT DEFAULT 'daily' CHECK (frequency IN ('daily', 'weekdays', '3days')),
  icon TEXT DEFAULT 'Sparkles',
  color TEXT DEFAULT '#EAE5F5',
  reminder_time TEXT DEFAULT '09:00',
  history JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.habit_completions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  habit_id UUID REFERENCES public.habits ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  completion_date DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(habit_id, completion_date)
);

-- ------------------------------------------------------------------------------
-- 5. DAILY CHECK-INS (Energy, Mood, Focus)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.daily_checkins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  checkin_date DATE DEFAULT CURRENT_DATE NOT NULL,
  energy_level INT CHECK (energy_level BETWEEN 1 AND 5),
  mood TEXT NOT NULL CHECK (mood IN ('peaceful', 'calm', 'focused', 'energetic', 'tired', 'anxious')),
  focus_level INT CHECK (focus_level BETWEEN 1 AND 5),
  note TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, checkin_date)
);

-- ------------------------------------------------------------------------------
-- 6. BRAIN DUMP NOTES
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.brain_dump_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  content TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('idea', 'todo', 'thought', 'reminder')),
  is_archived BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_braindump_user ON public.brain_dump_notes (user_id, is_archived);

-- ------------------------------------------------------------------------------
-- 7. ACTIVITY TEMPLATES & PROGRESS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.activity_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users ON DELETE CASCADE, -- NULL for public system presets
  category_id INT NOT NULL,
  category_name TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  estimated_minutes INT DEFAULT 15,
  steps JSONB NOT NULL,
  is_custom BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.user_template_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  template_id TEXT NOT NULL,
  template_title TEXT NOT NULL,
  current_step_index INT DEFAULT 0,
  steps JSONB NOT NULL,
  is_paused BOOLEAN DEFAULT false,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 8. SOCIAL POSTS, COMMENTS, LIKES, FOLLOWS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.user_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  content TEXT NOT NULL,
  tag TEXT DEFAULT '',
  image_url TEXT DEFAULT NULL,
  badge TEXT DEFAULT NULL,
  is_public BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.post_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID REFERENCES public.user_posts ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.post_likes (
  post_id UUID REFERENCES public.user_posts ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (post_id, user_id)
);

CREATE TABLE IF NOT EXISTS public.user_follows (
  follower_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  following_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (follower_id, following_id)
);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- Strict isolation: auth.uid() checks on every single table for all operations!
-- ==============================================================================

-- 1. Enable RLS on all tables
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subtasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.habits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.habit_completions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_checkins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.brain_dump_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_template_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.post_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.post_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_follows ENABLE ROW LEVEL SECURITY;

-- 2. user_profiles Policies
CREATE POLICY "Profiles are readable if public or own"
  ON public.user_profiles FOR SELECT
  USING (auth.uid() = id OR is_private = false);

CREATE POLICY "Users can create own profile"
  ON public.user_profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.user_profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can delete own profile"
  ON public.user_profiles FOR DELETE
  USING (auth.uid() = id);

-- 3. tasks Policies (Strict private personal data)
CREATE POLICY "Users can manage own tasks SELECT"
  ON public.tasks FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own tasks INSERT"
  ON public.tasks FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can manage own tasks UPDATE"
  ON public.tasks FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can manage own tasks DELETE"
  ON public.tasks FOR DELETE USING (auth.uid() = user_id);

-- 4. subtasks Policies
CREATE POLICY "Users can manage own subtasks SELECT"
  ON public.subtasks FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own subtasks INSERT"
  ON public.subtasks FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can manage own subtasks UPDATE"
  ON public.subtasks FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can manage own subtasks DELETE"
  ON public.subtasks FOR DELETE USING (auth.uid() = user_id);

-- 5. study_subjects, sessions & notes
CREATE POLICY "Users can manage own study_subjects SELECT"
  ON public.study_subjects FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own study_subjects ALL"
  ON public.study_subjects FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can manage own study_sessions SELECT"
  ON public.study_sessions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own study_sessions ALL"
  ON public.study_sessions FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can manage own study_notes ALL"
  ON public.study_notes FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- 6. habits & habit_completions
CREATE POLICY "Users can manage own habits ALL"
  ON public.habits FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can manage own habit_completions ALL"
  ON public.habit_completions FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- 7. daily_checkins (Extremely confidential)
CREATE POLICY "Users can manage own checkins SELECT"
  ON public.daily_checkins FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own checkins ALL"
  ON public.daily_checkins FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- 8. brain_dump_notes (Private thoughts)
CREATE POLICY "Users can manage own brain_dump ALL"
  ON public.brain_dump_notes FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- 9. activity_templates (Public presets or personal custom templates)
CREATE POLICY "Users can view public or own templates"
  ON public.activity_templates FOR SELECT
  USING (user_id IS NULL OR user_id = auth.uid());

CREATE POLICY "Users can create own custom templates"
  ON public.activity_templates FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can manage own custom templates"
  ON public.activity_templates FOR UPDATE
  USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own custom templates"
  ON public.activity_templates FOR DELETE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own template progress ALL"
  ON public.user_template_progress FOR ALL
  USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- 10. Social Posts & Interactions
CREATE POLICY "Public posts are visible to authenticated users"
  ON public.user_posts FOR SELECT
  USING (
    auth.uid() = user_id OR
    (is_public = true AND EXISTS (
      SELECT 1 FROM public.user_profiles p WHERE p.id = user_posts.user_id AND p.is_private = false
    ))
  );

CREATE POLICY "Users can create own posts"
  ON public.user_posts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own posts"
  ON public.user_posts FOR DELETE
  USING (auth.uid() = user_id);

CREATE POLICY "Comments are visible on visible posts"
  ON public.post_comments FOR SELECT
  USING (EXISTS (SELECT 1 FROM public.user_posts WHERE id = post_comments.post_id));

CREATE POLICY "Users can post comments"
  ON public.post_comments FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own comments"
  ON public.post_comments FOR DELETE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can toggle likes"
  ON public.post_likes FOR ALL
  USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can manage follows"
  ON public.user_follows FOR ALL
  USING (auth.uid() = follower_id) WITH CHECK (auth.uid() = follower_id);

-- ==============================================================================
-- SUPABASE STORAGE BUCKET: profile-photos
-- Setup script & RLS for private avatar uploads
-- ==============================================================================
INSERT INTO storage.buckets (id, name, public)
VALUES ('profile-photos', 'profile-photos', false)
ON CONFLICT (id) DO NOTHING;

-- Storage object RLS: User can only upload/manage inside their own folder: `${auth.uid()}/...`
CREATE POLICY "Users can upload their own profile photo"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'profile-photos' AND
    (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "Users can update their own profile photo"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'profile-photos' AND
    (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "Users can view their own or public profile photos"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'profile-photos' AND (
      (storage.foldername(name))[1] = auth.uid()::text
      OR EXISTS (
        SELECT 1 FROM public.user_profiles
        WHERE id::text = (storage.foldername(name))[1] AND is_private = false
      )
    )
  );

CREATE POLICY "Users can delete their own profile photo"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'profile-photos' AND
    (storage.foldername(name))[1] = auth.uid()::text
  );
