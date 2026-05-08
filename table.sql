-- WARNING: This schema is for context only and is not meant to be run.
-- Table order and constraints may not be valid for execution.

CREATE TABLE public.activities (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  icon text,
  thumbnail_url text,
  age_min integer,
  age_max integer,
  difficulty text,
  duration_minutes integer,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT activities_pkey PRIMARY KEY (id)
);
CREATE TABLE public.activity_q_types (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  activity_id uuid NOT NULL,
  q_type_id uuid NOT NULL,
  score numeric DEFAULT 1,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT activity_q_types_pkey PRIMARY KEY (id),
  CONSTRAINT activity_q_types_activity_id_fkey FOREIGN KEY (activity_id) REFERENCES public.activities(id),
  CONSTRAINT activity_q_types_q_type_id_fkey FOREIGN KEY (q_type_id) REFERENCES public.q_types(id)
);
CREATE TABLE public.children (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  parent_id uuid NOT NULL,
  first_name text NOT NULL,
  last_name text,
  gender text CHECK (gender = ANY (ARRAY['Male'::text, 'Female'::text, 'Other'::text])),
  dob date,
  school text,
  grade text,
  bio text,
  daily_goal_hours numeric DEFAULT 2,
  avatar_url text,
  interests text[] DEFAULT '{}'::text[],
  goals text[] DEFAULT '{}'::text[],
  strengths text[] DEFAULT '{}'::text[],
  personality_traits text[] DEFAULT '{}'::text[],
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT children_pkey PRIMARY KEY (id),
  CONSTRAINT children_parent_id_fkey FOREIGN KEY (parent_id) REFERENCES public.profiles(id)
);
CREATE TABLE public.profiles (
  id uuid NOT NULL,
  role character varying DEFAULT 'parent'::character varying,
  first_name text,
  last_name text,
  avatar_url text,
  email text,
  phone character varying,
  location text,
  city character varying,
  state character varying,
  country character varying,
  occupation character varying,
  bio text,
  is_verified boolean DEFAULT false,
  updated_at timestamp with time zone DEFAULT now(),
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT profiles_pkey PRIMARY KEY (id),
  CONSTRAINT profiles_id_fkey FOREIGN KEY (id) REFERENCES auth.users(id)
);
CREATE TABLE public.q_types (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  key text NOT NULL UNIQUE,
  title text NOT NULL,
  color text,
  icon text,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT q_types_pkey PRIMARY KEY (id)
);
CREATE TABLE public.child_activities (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  child_id uuid NOT NULL,
  global_activity_id uuid,
  title text NOT NULL,
  date timestamp with time zone,
  duration_minutes integer,
  score numeric DEFAULT 0,
  tags text[] DEFAULT '{}'::text[],
  icon_name text,
  icon_color text,
  primary_color text,
  start_time text,
  repeat_weekly boolean DEFAULT false,
  repeat_days text[] DEFAULT '{}'::text[],
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT child_activities_pkey PRIMARY KEY (id),
  CONSTRAINT child_activities_child_id_fkey FOREIGN KEY (child_id) REFERENCES public.children(id) ON DELETE CASCADE,
  CONSTRAINT child_activities_global_activity_id_fkey FOREIGN KEY (global_activity_id) REFERENCES public.activities(id) ON DELETE SET NULL
);
CREATE TABLE public.child_activity_q_types (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  child_activity_id uuid NOT NULL,
  q_type_id uuid NOT NULL,
  score numeric DEFAULT 1,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT child_activity_q_types_pkey PRIMARY KEY (id),
  CONSTRAINT child_activity_q_types_activity_id_fkey FOREIGN KEY (child_activity_id) REFERENCES public.child_activities(id) ON DELETE CASCADE,
  CONSTRAINT child_activity_q_types_q_type_id_fkey FOREIGN KEY (q_type_id) REFERENCES public.q_types(id) ON DELETE CASCADE
);