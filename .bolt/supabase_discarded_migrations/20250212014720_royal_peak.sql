-- Drop existing functions if they exist
DROP FUNCTION IF EXISTS check_user_role CASCADE;
DROP FUNCTION IF EXISTS get_user_role CASCADE;
DROP FUNCTION IF EXISTS has_admin_access CASCADE;
DROP FUNCTION IF EXISTS is_super_admin CASCADE;

-- Clean up profiles table
ALTER TABLE profiles 
DROP CONSTRAINT IF EXISTS profiles_role_check,
DROP COLUMN IF EXISTS role CASCADE,
DROP COLUMN IF EXISTS current_role CASCADE,
DROP COLUMN IF EXISTS user_role CASCADE;

-- Add new role column with simple constraints
ALTER TABLE profiles 
ADD COLUMN role text NOT NULL DEFAULT 'user'
CHECK (role IN ('admin', 'user'));

-- Create function to handle new user creation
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

-- Recreate trigger
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Create role check function
CREATE OR REPLACE FUNCTION check_user_role(user_id uuid)
RETURNS text
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN (
    SELECT role
    FROM profiles
    WHERE id = user_id
  );
END;
$$;

-- Create admin check function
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
GRANT EXECUTE ON FUNCTION check_user_role TO authenticated;
GRANT EXECUTE ON FUNCTION is_admin TO authenticated;

-- Update RLS policies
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