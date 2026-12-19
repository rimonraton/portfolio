/*
  # Create blog posts, project videos, and API demo tables

  1. New Tables
    - `blog_posts`
      - `id` (uuid, primary key)
      - `title` (text, not null)
      - `slug` (text, unique, not null)
      - `excerpt` (text, not null)
      - `content` (text, not null)
      - `cover_image` (text)
      - `tags` (text array, default empty)
      - `published` (boolean, default false)
      - `created_at` (timestamptz, default now)
      - `updated_at` (timestamptz, default now)

    - `project_videos`
      - `id` (uuid, primary key)
      - `project_title` (text, not null)
      - `video_url` (text, not null)
      - `video_type` (text, default 'youtube') - youtube, vimeo, or direct
      - `description` (text, not null)
      - `thumbnail_url` (text)
      - `duration` (text)
      - `created_at` (timestamptz, default now)

    - `api_demos`
      - `id` (uuid, primary key)
      - `name` (text, not null)
      - `description` (text, not null)
      - `method` (text, default 'GET')
      - `endpoint_url` (text, not null)
      - `default_headers` (jsonb, default '{}')
      - `default_body` (text, default '')
      - `category` (text, default 'general')
      - `is_active` (boolean, default true)
      - `created_at` (timestamptz, default now)

  2. Security
    - Enable RLS on all tables
    - Public read-only access for published blog posts
    - Public read-only access for project videos
    - Public read-only access for active API demos
*/

CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  excerpt text NOT NULL DEFAULT '',
  content text NOT NULL DEFAULT '',
  cover_image text,
  tags text[] DEFAULT '{}',
  published boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read published blog posts"
  ON blog_posts
  FOR SELECT
  TO anon, authenticated
  USING (published = true);

CREATE TABLE IF NOT EXISTS project_videos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_title text NOT NULL,
  video_url text NOT NULL,
  video_type text DEFAULT 'youtube',
  description text NOT NULL DEFAULT '',
  thumbnail_url text,
  duration text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE project_videos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read project videos"
  ON project_videos
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE TABLE IF NOT EXISTS api_demos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL DEFAULT '',
  method text DEFAULT 'GET',
  endpoint_url text NOT NULL,
  default_headers jsonb DEFAULT '{}',
  default_body text DEFAULT '',
  category text DEFAULT 'general',
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE api_demos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read active API demos"
  ON api_demos
  FOR SELECT
  TO anon, authenticated
  USING (is_active = true);
