-- Add user_role column if it doesn't exist
DO $$ 
BEGIN
  -- Add column if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'profiles' AND column_name = 'user_role'
  ) THEN
    ALTER TABLE profiles ADD COLUMN user_role text DEFAULT 'user';
  END IF;

  -- Add check constraint if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.constraint_column_usage 
    WHERE table_name = 'profiles' AND constraint_name = 'profiles_user_role_check'
  ) THEN
    ALTER TABLE profiles 
    ADD CONSTRAINT profiles_user_role_check 
    CHECK (user_role IN ('user', 'admin'));
  END IF;
END $$;

-- Add index for faster role lookups if it doesn't exist
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_indexes 
    WHERE tablename = 'profiles' AND indexname = 'idx_profiles_user_role'
  ) THEN
    CREATE INDEX idx_profiles_user_role ON profiles(user_role);
  END IF;
END $$;

-- Update any NULL user_role values to 'user'
UPDATE profiles 
SET user_role = 'user' 
WHERE user_role IS NULL;

-- Ensure admin users have correct user_role
UPDATE profiles p
SET user_role = 'admin'
WHERE EXISTS (
  SELECT 1 
  FROM admin_roles ar 
  WHERE ar.user_id = p.id
)
AND p.user_role = 'user';

-- Add function to safely get user role
CREATE OR REPLACE FUNCTION get_user_role(user_id uuid)
RETURNS text
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN (
    SELECT user_role
    FROM profiles
    WHERE id = user_id
  );
END;
$$;

-- Grant execute permission
GRANT EXECUTE ON FUNCTION get_user_role TO authenticated;