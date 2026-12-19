import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image: string | null;
  tags: string[];
  published: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProjectVideo {
  id: string;
  project_title: string;
  video_url: string;
  video_type: 'youtube' | 'vimeo' | 'direct';
  description: string;
  thumbnail_url: string | null;
  duration: string | null;
  created_at: string;
}

export interface ApiDemo {
  id: string;
  name: string;
  description: string;
  method: string;
  endpoint_url: string;
  default_headers: Record<string, string>;
  default_body: string;
  category: string;
  is_active: boolean;
  created_at: string;
}
