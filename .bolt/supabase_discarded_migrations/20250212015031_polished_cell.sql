-- Drop all existing functions and triggers
DO $$ 
BEGIN
  -- Drop all functions
  DROP FUNCTION IF EXISTS check_user_role CASCADE;
  DROP FUNCTION IF EXISTS get_user_role CASCADE;
  DROP FUNCTION IF EXISTS has_admin_access CASCADE;
  DROP FUNCTION IF EXISTS is_super_admin CASCADE;
  DROP FUNCTION IF EXISTS is_admin CASCADE;
  DROP FUNCTION IF EXISTS handle_new_user CASCADE;
  
  -- Drop all triggers
  DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
END $$;

-- Drop all existing tables except profiles
DROP TABLE IF EXISTS admin_roles CASCADE;
DROP TABLE IF EXISTS admin_requests CASCADE;
DROP TABLE IF EXISTS role_assignments CASCADE;
DROP TABLE IF EXISTS company_invites CASCADE;
DROP TABLE IF EXISTS companies CASCADE;

-- Clean up profiles table completely
TRUNCATE TABLE profiles CASCADE;

-- Recreate profiles table with minimal structure
ALTER TABLE profiles 
DROP CONSTRAINT IF EXISTS profiles_role_check,
DROP COLUMN IF EXISTS role CASCADE,
DROP COLUMN IF EXISTS current_role CASCADE,
DROP COLUMN IF EXISTS user_role CASCADE,
DROP COLUMN IF EXISTS is_admin CASCADE,
ADD COLUMN role text NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user'));

-- Create simple user creation function
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (
    id,
    email,
    username,
    role
  )
  VALUES (
    new.id,
    new.email,
    new.raw_user_meta_data->>'username',
    COALESCE(new.raw_user_meta_data->>'role', 'user')
  );
  RETURN new;
END;
$$ language plpgsql security definer;

-- Create user creation trigger
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Set up RLS policies
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can read own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;

CREATE POLICY "Users can read own profile"
  ON profiles
  FOR SELECT
  TO authenticated
  USING (
    id = auth.uid() OR
    role = 'admin'
  );

CREATE POLICY "Users can update own profile"
  ON profiles
  FOR UPDATE
  TO authenticated
  USING (id = auth.uid());