-- Drop all existing user-related functions
DO $$ 
BEGIN
  -- Drop role-related functions
  DROP FUNCTION IF EXISTS check_user_role CASCADE;
  DROP FUNCTION IF EXISTS get_user_role CASCADE;
  DROP FUNCTION IF EXISTS has_admin_access CASCADE;
  DROP FUNCTION IF EXISTS is_super_admin CASCADE;
  DROP FUNCTION IF EXISTS is_admin CASCADE;
  DROP FUNCTION IF EXISTS check_user_roles CASCADE;
  DROP FUNCTION IF EXISTS get_effective_role CASCADE;
  DROP FUNCTION IF EXISTS update_user_role CASCADE;
  DROP FUNCTION IF EXISTS refresh_user_roles_cache CASCADE;
  DROP FUNCTION IF EXISTS handle_new_user CASCADE;
  DROP FUNCTION IF EXISTS log_role_changes CASCADE;
  DROP FUNCTION IF EXISTS refresh_role_cache CASCADE;

  -- Drop all existing triggers
  DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
  DROP TRIGGER IF EXISTS update_role_cache ON profiles;
  DROP TRIGGER IF EXISTS refresh_roles_cache_profiles ON profiles;
  DROP TRIGGER IF EXISTS refresh_roles_cache_admin_roles ON admin_roles;
  DROP TRIGGER IF EXISTS admin_audit_log ON admin_roles;
  DROP TRIGGER IF EXISTS log_role_changes_trigger ON profiles;

  -- Drop materialized views
  DROP MATERIALIZED VIEW IF EXISTS role_cache;
  DROP MATERIALIZED VIEW IF EXISTS user_roles_cache;
END $$;

-- Drop all existing tables
DROP TABLE IF EXISTS admin_roles CASCADE;
DROP TABLE IF EXISTS admin_requests CASCADE;
DROP TABLE IF EXISTS role_assignments CASCADE;
DROP TABLE IF EXISTS company_invites CASCADE;
DROP TABLE IF EXISTS companies CASCADE;

-- Clean up profiles table
TRUNCATE TABLE profiles CASCADE;
ALTER TABLE profiles 
DROP CONSTRAINT IF EXISTS profiles_role_check,
DROP CONSTRAINT IF EXISTS profiles_user_role_check,
DROP CONSTRAINT IF EXISTS profiles_current_role_check;

-- Remove all role-related columns
ALTER TABLE profiles 
DROP COLUMN IF EXISTS role CASCADE,
DROP COLUMN IF EXISTS current_role CASCADE,
DROP COLUMN IF EXISTS user_role CASCADE,
DROP COLUMN IF EXISTS is_admin CASCADE;

-- Create new minimal profiles table structure
ALTER TABLE profiles ADD COLUMN role text NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user'));

-- Create simple function to handle new user creation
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

-- Create new trigger for user creation
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Create simple role check function
CREATE OR REPLACE FUNCTION is_admin(user_id uuid)
RETURNS boolean
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 
    FROM profiles
    WHERE id = user_id 
    AND role = 'admin'
  );
END;
$$;

-- Grant execute permissions
GRANT EXECUTE ON FUNCTION is_admin TO authenticated;

-- Set up basic RLS policies
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can read own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;

CREATE POLICY "Users can read own profile"
  ON profiles
  FOR SELECT
  TO authenticated
  USING (
    id = auth.uid() OR
    is_admin(auth.uid())
  );

CREATE POLICY "Users can update own profile"
  ON profiles
  FOR UPDATE
  TO authenticated
  USING (id = auth.uid())
  WITH CHECK (
    CASE 
      WHEN NEW.role != OLD.role THEN
        is_admin(auth.uid())
      ELSE 
        true
    END
  );