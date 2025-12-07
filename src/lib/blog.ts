import { supabase } from './supabase';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  image_url?: string;
  category?: string;
  status: 'draft' | 'published' | 'archived';
  published_at?: string;
  created_at: string;
  updated_at: string;
  author_id?: string;
  metadata?: Record<string, any>;
}

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
  created_at: string;
}

export const blogApi = {
  async getPosts(options: {
    status?: 'draft' | 'published' | 'archived';
    category?: string;
    page?: number;
    limit?: number;
  } = {}) {
    try {
      const {
        status = 'published',
        category,
        page = 1,
        limit = 10
      } = options;

      let query = supabase
        .from('blog_posts')
        .select(`
          *,
          category:blog_categories(name, slug)
        `)
        .eq('status', status)
        .order('published_at', { ascending: false })
        .range((page - 1) * limit, page * limit);

      if (category) {
        query = query.eq('blog_categories.slug', category);
      }

      const { data, error } = await query;

      if (error) throw error;

      return data as BlogPost[];
    } catch (error) {
      console.error('Error fetching blog posts:', error);
      throw error;
    }
  },

  async getPost(slug: string) {
    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select(`
          *,
          category:blog_categories(name, slug)
        `)
        .eq('slug', slug)
        .single();

      if (error) throw error;

      return data as BlogPost;
    } catch (error) {
      console.error('Error fetching blog post:', error);
      throw error;
    }
  },

  async getCategories() {
    try {
      const { data, error } = await supabase
        .from('blog_categories')
        .select('*')
        .order('name');

      if (error) throw error;

      return data as BlogCategory[];
    } catch (error) {
      console.error('Error fetching blog categories:', error);
      throw error;
    }
  },

  async createWebhookKey(name: string) {
    try {
      const apiKey = crypto.randomUUID();

      const { data, error } = await supabase
        .from('webhook_auth')
        .insert({
          name,
          api_key: apiKey
        })
        .select()
        .single();

      if (error) throw error;

      return data;
    } catch (error) {
      console.error('Error creating webhook key:', error);
      throw error;
    }
  },

  async getWebhookKeys() {
    try {
      const { data, error } = await supabase
        .from('webhook_auth')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      return data;
    } catch (error) {
      console.error('Error fetching webhook keys:', error);
      throw error;
    }
  },

  async deleteWebhookKey(id: string) {
    try {
      const { error } = await supabase
        .from('webhook_auth')
        .delete()
        .eq('id', id);

      if (error) throw error;
    } catch (error) {
      console.error('Error deleting webhook key:', error);
      throw error;
    }
  }
};