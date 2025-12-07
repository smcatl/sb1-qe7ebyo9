-- Drop existing admin_roles table and related functions
DROP TABLE IF EXISTS admin_roles CASCADE;
DROP FUNCTION IF EXISTS check_user_roles CASCADE;
DROP FUNCTION IF EXISTS has_admin_access CASCADE;

-- Update profiles table
ALTER TABLE profiles
  DROP CONSTRAINT IF EXISTS profiles_role_check,
  ADD CONSTRAINT profiles_role_check 
    CHECK (role IN ('user', 'admin', 'super_admin'));

-- Add role column if it doesn't exist
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 
    FROM information_schema.columns 
    WHERE table_name = 'profiles' 
    AND column_name = 'role'
  ) THEN
    ALTER TABLE profiles ADD COLUMN role text NOT NULL DEFAULT 'user';
  END IF;
END $$;

-- Create role check function
CREATE OR REPLACE FUNCTION check_user_role(user_id uuid)
RETURNS TABLE (
  role text,
  has_admin_access boolean
) 
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
STABLE
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    p.role,
    p.role IN ('admin', 'super_admin') as has_admin_access
  FROM profiles p
  WHERE p.id = user_id;

  -- Return defaults if no profile found
  IF NOT FOUND THEN
    RETURN QUERY SELECT 'user'::text, false::boolean;
  END IF;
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
DROP POLICY IF EXISTS "Users can read own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Admins can view all profiles" ON profiles;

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

-- Create admin requests table
CREATE TABLE IF NOT EXISTS admin_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  requested_role text NOT NULL CHECK (requested_role IN ('admin', 'super_admin')),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  reason text,
  reviewed_by uuid REFERENCES auth.users(id),
  reviewed_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE admin_requests ENABLE ROW LEVEL SECURITY;

-- Create policies for admin_requests
CREATE POLICY "Users can view their own requests"
  ON admin_requests
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create requests"
  ON admin_requests
  FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = user_id AND
    NOT EXISTS (
      SELECT 1 FROM admin_requests
      WHERE user_id = auth.uid() AND status = 'pending'
    )
  );

CREATE POLICY "Admins can view all requests"
  ON admin_requests
  FOR SELECT
  TO authenticated
  USING (has_admin_access(auth.uid()));

CREATE POLICY "Super admins can manage requests"
  ON admin_requests
  FOR ALL
  TO authenticated
  USING (is_super_admin(auth.uid()));

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_admin_requests_user_id ON admin_requests(user_id);
CREATE INDEX IF NOT EXISTS idx_admin_requests_status ON admin_requests(status);