/*
  # Blog System Schema

  1. New Tables
    - `blog_posts`
      - `id` (uuid, primary key)
      - `title` (text)
      - `slug` (text, unique)
      - `content` (text)
      - `excerpt` (text)
      - `image_url` (text)
      - `category` (text)
      - `status` (text)
      - `published_at` (timestamptz)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
      - `author_id` (uuid, references auth.users)
      - `metadata` (jsonb)

    - `blog_categories`
      - `id` (uuid, primary key)
      - `name` (text, unique)
      - `slug` (text, unique)
      - `description` (text)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for:
      - Public read access for published posts
      - Admin write access for all posts
      - Admin access for categories
*/

-- Create blog_categories table
CREATE TABLE IF NOT EXISTS blog_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  slug text NOT NULL UNIQUE,
  description text,
  created_at timestamptz DEFAULT now()
);

-- Create blog_posts table
CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  content text NOT NULL,
  excerpt text,
  image_url text,
  category uuid REFERENCES blog_categories(id),
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  published_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  author_id uuid REFERENCES auth.users(id),
  metadata jsonb DEFAULT '{}'::jsonb,

  -- Add constraint to ensure published_at is set when status is published
  CONSTRAINT published_posts_require_date CHECK (
    (status = 'published' AND published_at IS NOT NULL) OR
    (status != 'published')
  )
);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for updated_at
CREATE TRIGGER update_blog_posts_updated_at
  BEFORE UPDATE ON blog_posts
  FOR EACH ROW
  EXECUTE PROCEDURE update_updated_at_column();

-- Enable RLS
ALTER TABLE blog_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

-- Policies for blog_categories
CREATE POLICY "Allow public read access to categories"
  ON blog_categories
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow admin write access to categories"
  ON blog_categories
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.uid() = id
      AND raw_user_meta_data->>'role' = 'admin'
    )
  );

-- Policies for blog_posts
CREATE POLICY "Allow public read access to published posts"
  ON blog_posts
  FOR SELECT
  TO public
  USING (status = 'published');

CREATE POLICY "Allow admin full access to posts"
  ON blog_posts
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.uid() = id
      AND raw_user_meta_data->>'role' = 'admin'
    )
  );

-- Create webhook auth table
CREATE TABLE IF NOT EXISTS webhook_auth (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  api_key text NOT NULL UNIQUE,
  created_at timestamptz DEFAULT now(),
  last_used_at timestamptz
);

ALTER TABLE webhook_auth ENABLE ROW LEVEL SECURITY;

-- Create webhook auth policy
CREATE POLICY "Allow admin access to webhook_auth"
  ON webhook_auth
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.uid() = id
      AND raw_user_meta_data->>'role' = 'admin'
    )
  );

-- Create function to validate webhook API key
CREATE OR REPLACE FUNCTION validate_webhook_api_key(api_key text)
RETURNS boolean AS $$
BEGIN
  -- Update last_used_at timestamp
  UPDATE webhook_auth
  SET last_used_at = now()
  WHERE webhook_auth.api_key = validate_webhook_api_key.api_key;
  
  -- Return whether API key exists
  RETURN EXISTS (
    SELECT 1 FROM webhook_auth
    WHERE webhook_auth.api_key = validate_webhook_api_key.api_key
  );
END;
$$ language 'plpgsql' SECURITY DEFINER;

-- Create function to publish blog post via webhook
CREATE OR REPLACE FUNCTION publish_blog_post(
  api_key text,
  title text,
  content text,
  excerpt text DEFAULT NULL,
  image_url text DEFAULT NULL,
  category_name text DEFAULT NULL,
  metadata jsonb DEFAULT '{}'::jsonb
)
RETURNS uuid AS $$
DECLARE
  category_id uuid;
  post_id uuid;
  post_slug text;
BEGIN
  -- Validate API key
  IF NOT validate_webhook_api_key(api_key) THEN
    RAISE EXCEPTION 'Invalid API key';
  END IF;

  -- Generate slug from title
  post_slug := lower(regexp_replace(title, '[^a-zA-Z0-9]+', '-', 'g'));
  
  -- Handle category
  IF category_name IS NOT NULL THEN
    -- Get or create category
    INSERT INTO blog_categories (name, slug)
    VALUES (
      category_name,
      lower(regexp_replace(category_name, '[^a-zA-Z0-9]+', '-', 'g'))
    )
    ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name
    RETURNING id INTO category_id;
  END IF;

  -- Create blog post
  INSERT INTO blog_posts (
    title,
    slug,
    content,
    excerpt,
    image_url,
    category,
    status,
    published_at,
    metadata
  )
  VALUES (
    title,
    post_slug,
    content,
    excerpt,
    image_url,
    category_id,
    'published',
    now(),
    metadata
  )
  RETURNING id INTO post_id;

  RETURN post_id;
END;
$$ language 'plpgsql' SECURITY DEFINER;