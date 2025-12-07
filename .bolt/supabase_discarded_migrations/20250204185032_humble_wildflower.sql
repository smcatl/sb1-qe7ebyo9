-- Drop admin_roles table and related functions
DROP TABLE IF EXISTS admin_roles CASCADE;
DROP FUNCTION IF EXISTS check_user_roles CASCADE;
DROP FUNCTION IF EXISTS has_admin_access CASCADE;

-- Update profiles table
ALTER TABLE profiles
  DROP CONSTRAINT IF EXISTS profiles_role_check,
  ADD CONSTRAINT profiles_role_check 
    CHECK (role IN ('user', 'admin', 'super_admin'));

-- Create new role check function
CREATE OR REPLACE FUNCTION check_user_role(user_id uuid)
RETURNS text
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
STABLE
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
CREATE OR REPLACE FUNCTION has_admin_access(user_id uuid)
RETURNS boolean
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
STABLE
AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 
    FROM profiles
    WHERE id = user_id 
    AND role IN ('admin', 'super_admin')
  );
END;
$$;

-- Create super admin check function
CREATE OR REPLACE FUNCTION is_super_admin(user_id uuid)
RETURNS boolean
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
STABLE
AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 
    FROM profiles
    WHERE id = user_id 
    AND role = 'super_admin'
  );
END;
$$;

-- Grant execute permissions
GRANT EXECUTE ON FUNCTION check_user_role TO authenticated;
GRANT EXECUTE ON FUNCTION has_admin_access TO authenticated;
GRANT EXECUTE ON FUNCTION is_super_admin TO authenticated;

-- Update RLS policies
ALTER TABLE profiles DROP POLICY IF EXISTS "Users can read own profile";
ALTER TABLE profiles DROP POLICY IF EXISTS "Users can update own profile";
ALTER TABLE profiles DROP POLICY IF EXISTS "Admins can view all profiles";

-- Create new policies
CREATE POLICY "Users can read own profile"
  ON profiles
  FOR SELECT
  TO authenticated
  USING (
    id = auth.uid() OR
    has_admin_access(auth.uid())
  );

CREATE POLICY "Users can update own profile"
  ON profiles
  FOR UPDATE
  TO authenticated
  USING (id = auth.uid())
  WITH CHECK (
    CASE 
      WHEN NEW.role != OLD.role THEN
        is_super_admin(auth.uid())
      ELSE 
        true
    END
  );

CREATE POLICY "Super admins can manage all profiles"
  ON profiles
  FOR ALL
  TO authenticated
  USING (is_super_admin(auth.uid()));

-- Create index for role-based queries
CREATE INDEX IF NOT EXISTS idx_profiles_role ON profiles(role);