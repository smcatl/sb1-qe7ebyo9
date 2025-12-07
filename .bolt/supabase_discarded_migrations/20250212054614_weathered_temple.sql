-- Create a more efficient role checking function
CREATE OR REPLACE FUNCTION check_user_roles(user_id uuid)
RETURNS TABLE (
  user_role text,
  has_admin_access boolean
)
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    p.role,
    EXISTS (
      SELECT 1 
      FROM admin_roles ar 
      WHERE ar.user_id = user_id
      LIMIT 1
    ) as has_admin_access
  FROM profiles p
  WHERE p.id = user_id;
END;
$$;

-- Grant execute permission
GRANT EXECUTE ON FUNCTION check_user_roles TO authenticated;

-- Ensure all profiles have role set
UPDATE profiles 
SET role = 'user' 
WHERE role IS NULL;

-- Fix admin roles
UPDATE profiles p
SET role = 'admin'
WHERE EXISTS (
  SELECT 1 
  FROM admin_roles ar 
  WHERE ar.user_id = p.id
)
AND role != 'admin';

-- Create policy for checking roles
DROP POLICY IF EXISTS "Allow role checks" ON profiles;
CREATE POLICY "Allow role checks"
  ON profiles
  FOR SELECT
  TO authenticated
  USING (
    id = auth.uid() OR
    EXISTS (
      SELECT 1 
      FROM admin_roles ar 
      WHERE ar.user_id = auth.uid()
    )
  );