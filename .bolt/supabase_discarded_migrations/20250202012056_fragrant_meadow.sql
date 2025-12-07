-- Drop existing function if it exists
DROP FUNCTION IF EXISTS check_user_roles(uuid);

-- Create a more efficient role checking function
CREATE OR REPLACE FUNCTION check_user_roles(user_id uuid)
RETURNS TABLE (
  current_role text,
  has_admin_access boolean
) 
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    COALESCE(p.current_role, 'user') as current_role,
    EXISTS (
      SELECT 1 
      FROM admin_roles ar 
      WHERE ar.user_id = $1
      LIMIT 1
    ) as has_admin_access
  FROM profiles p
  WHERE p.id = $1;

  -- If no profile found, return default values
  IF NOT FOUND THEN
    RETURN QUERY SELECT 'user'::text, false::boolean;
  END IF;
END;
$$;

-- Grant execute permission
GRANT EXECUTE ON FUNCTION check_user_roles(uuid) TO authenticated;

-- Ensure current_role is set for all profiles
UPDATE profiles 
SET current_role = 'user' 
WHERE current_role IS NULL;

-- Fix admin roles to ensure consistency
UPDATE profiles p
SET current_role = 'admin'
WHERE EXISTS (
  SELECT 1 
  FROM admin_roles ar 
  WHERE ar.user_id = p.id
)
AND current_role != 'admin';

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_profiles_role_lookup 
ON profiles(id, current_role);

-- Create index for admin roles lookup
CREATE INDEX IF NOT EXISTS idx_admin_roles_user_lookup 
ON admin_roles(user_id);