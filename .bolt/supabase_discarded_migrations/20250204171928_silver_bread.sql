-- Drop existing functions if they exist
DROP FUNCTION IF EXISTS check_user_roles(uuid);
DROP FUNCTION IF EXISTS has_admin_access(uuid);

-- Create a simpler role check function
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
BEGIN
  RETURN QUERY
  SELECT 
    p.current_role,
    EXISTS (
      SELECT 1 
      FROM admin_roles ar 
      WHERE ar.user_id = $1
    ) as has_admin_access
  FROM profiles p
  WHERE p.id = $1;

  -- If no results, return default values
  IF NOT FOUND THEN
    RETURN QUERY SELECT 'user'::text, false::boolean;
  END IF;
END;
$$;

-- Create a simpler admin check function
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
    FROM profiles p
    WHERE p.id = $1 
    AND p.current_role = 'admin'
  );
END;
$$;

-- Grant execute permissions
GRANT EXECUTE ON FUNCTION check_user_roles(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION has_admin_access(uuid) TO authenticated;