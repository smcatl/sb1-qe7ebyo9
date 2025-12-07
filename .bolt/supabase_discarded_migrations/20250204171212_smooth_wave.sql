-- Drop existing function if exists
DROP FUNCTION IF EXISTS check_user_roles(uuid);

-- Create function to check user roles
CREATE OR REPLACE FUNCTION check_user_roles(user_id uuid)
RETURNS TABLE (
  current_role text,
  has_admin_access boolean
) 
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
DECLARE
  v_role text;
  v_has_admin boolean;
BEGIN
  -- Get user's current role and admin status
  SELECT 
    p.current_role,
    EXISTS (
      SELECT 1 
      FROM admin_roles ar 
      WHERE ar.user_id = $1
      LIMIT 1
    )
  INTO v_role, v_has_admin
  FROM profiles p
  WHERE p.id = $1;

  -- Return results
  RETURN QUERY 
  SELECT 
    COALESCE(v_role, 'user')::text as current_role,
    COALESCE(v_has_admin, false) as has_admin_access;
END;
$$;

-- Grant execute permission
GRANT EXECUTE ON FUNCTION check_user_roles(uuid) TO authenticated;

-- Create helper function to check if user has admin access
CREATE OR REPLACE FUNCTION has_admin_access(user_id uuid)
RETURNS boolean
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 
    FROM profiles p
    JOIN admin_roles ar ON ar.user_id = p.id
    WHERE p.id = $1 
    AND p.current_role = 'admin'
  );
END;
$$;

-- Grant execute permission
GRANT EXECUTE ON FUNCTION has_admin_access(uuid) TO authenticated;

-- Ensure indexes exist for performance
CREATE INDEX IF NOT EXISTS idx_profiles_role_check 
ON profiles(id, current_role);

CREATE INDEX IF NOT EXISTS idx_admin_roles_user_check 
ON admin_roles(user_id);