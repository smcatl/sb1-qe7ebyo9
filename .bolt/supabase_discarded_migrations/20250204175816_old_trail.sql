-- Drop existing functions if they exist
DROP FUNCTION IF EXISTS check_user_roles(uuid);
DROP FUNCTION IF EXISTS has_admin_access(uuid);

-- Create a more efficient role check function
CREATE OR REPLACE FUNCTION check_user_roles(user_id uuid)
RETURNS TABLE (
  current_role text,
  has_admin_access boolean
) 
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
STABLE
AS $$
DECLARE
  v_role text;
  v_has_admin boolean;
BEGIN
  -- Get user's current role and admin status atomically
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

  -- Return results with defaults if not found
  RETURN QUERY 
  SELECT 
    COALESCE(v_role, 'user')::text as current_role,
    COALESCE(v_has_admin, false) as has_admin_access;
END;
$$;

-- Create a more efficient admin check function
CREATE OR REPLACE FUNCTION has_admin_access(user_id uuid)
RETURNS boolean
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
STABLE
AS $$
BEGIN
  -- Check both current role and admin role existence
  RETURN EXISTS (
    SELECT 1 
    FROM profiles p
    WHERE p.id = $1 
    AND p.current_role = 'admin'
    AND EXISTS (
      SELECT 1 
      FROM admin_roles ar 
      WHERE ar.user_id = p.id
    )
  );
END;
$$;

-- Grant execute permissions
GRANT EXECUTE ON FUNCTION check_user_roles(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION has_admin_access(uuid) TO authenticated;

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_profiles_role_lookup 
ON profiles(id, current_role);

CREATE INDEX IF NOT EXISTS idx_admin_roles_user_lookup 
ON admin_roles(user_id);