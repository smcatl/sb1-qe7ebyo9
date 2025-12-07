/*
  # Optimize role management system

  1. Changes
    - Add role caching
    - Optimize role check functions
    - Add composite indexes
    - Improve error handling

  2. Security
    - Maintain existing RLS policies
    - Add additional security checks
*/

-- Create materialized view for role caching
CREATE MATERIALIZED VIEW IF NOT EXISTS role_cache AS
SELECT 
  p.id as user_id,
  p.role,
  p.current_role,
  p.updated_at
FROM profiles p;

-- Create unique index on the cache
CREATE UNIQUE INDEX IF NOT EXISTS idx_role_cache_user_id 
ON role_cache(user_id);

-- Create composite indexes for better performance
CREATE INDEX IF NOT EXISTS idx_profiles_role_lookup 
ON profiles(id, role, current_role);

CREATE INDEX IF NOT EXISTS idx_admin_requests_status_user 
ON admin_requests(status, user_id);

-- Create optimized role check function
CREATE OR REPLACE FUNCTION check_user_role(user_id uuid)
RETURNS TABLE (
  role text,
  current_role text,
  has_admin_access boolean
) 
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
STABLE
AS $$
BEGIN
  -- First try cache
  RETURN QUERY
  SELECT 
    rc.role,
    rc.current_role,
    rc.role IN ('admin', 'super_admin') as has_admin_access
  FROM role_cache rc
  WHERE rc.user_id = $1;

  -- If not in cache, query profiles directly
  IF NOT FOUND THEN
    RETURN QUERY
    SELECT 
      p.role,
      p.current_role,
      p.role IN ('admin', 'super_admin') as has_admin_access
    FROM profiles p
    WHERE p.id = $1;
  END IF;

  -- If still not found, return defaults
  IF NOT FOUND THEN
    RETURN QUERY
    SELECT 
      'user'::text as role,
      'user'::text as current_role,
      false as has_admin_access;
  END IF;
END;
$$;

-- Create function to refresh role cache
CREATE OR REPLACE FUNCTION refresh_role_cache()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  REFRESH MATERIALIZED VIEW CONCURRENTLY role_cache;
  RETURN NULL;
END;
$$;

-- Create trigger to keep cache updated
CREATE TRIGGER update_role_cache
  AFTER INSERT OR UPDATE OF role, current_role
  ON profiles
  FOR EACH STATEMENT
  EXECUTE FUNCTION refresh_role_cache();

-- Create function for safe role updates
CREATE OR REPLACE FUNCTION update_user_role(
  target_user_id uuid,
  new_role text,
  admin_user_id uuid
)
RETURNS boolean
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
DECLARE
  v_admin_role text;
BEGIN
  -- Get admin's role
  SELECT role INTO v_admin_role
  FROM profiles
  WHERE id = admin_user_id;

  -- Verify permissions
  IF v_admin_role != 'super_admin' THEN
    RAISE EXCEPTION 'Only super admins can update roles';
  END IF;

  -- Validate new role
  IF new_role NOT IN ('user', 'admin', 'super_admin') THEN
    RAISE EXCEPTION 'Invalid role specified';
  END IF;

  -- Update role
  UPDATE profiles
  SET role = new_role,
      current_role = new_role,
      updated_at = now()
  WHERE id = target_user_id;

  -- Log the change
  INSERT INTO activity_logs (
    user_id,
    action,
    entity_type,
    entity_id,
    metadata
  ) VALUES (
    admin_user_id,
    'role_update',
    'profiles',
    target_user_id,
    jsonb_build_object(
      'new_role', new_role,
      'timestamp', now()
    )
  );

  RETURN FOUND;
EXCEPTION
  WHEN OTHERS THEN
    -- Log error and return false
    INSERT INTO activity_logs (
      user_id,
      action,
      entity_type,
      entity_id,
      metadata
    ) VALUES (
      admin_user_id,
      'role_update_error',
      'profiles',
      target_user_id,
      jsonb_build_object(
        'error', SQLERRM,
        'timestamp', now()
      )
    );
    RETURN false;
END;
$$;

-- Grant permissions
GRANT EXECUTE ON FUNCTION check_user_role TO authenticated;
GRANT EXECUTE ON FUNCTION update_user_role TO authenticated;

-- Refresh initial cache
REFRESH MATERIALIZED VIEW role_cache;