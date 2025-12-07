-- Ensure user_role column exists and has correct constraints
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

  -- Add index if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM pg_indexes 
    WHERE tablename = 'profiles' AND indexname = 'idx_profiles_user_role'
  ) THEN
    CREATE INDEX idx_profiles_user_role ON profiles(user_role);
  END IF;
END $$;

-- Update any NULL user_role values
UPDATE profiles 
SET user_role = COALESCE(user_role, 'user');

-- Ensure admin users have correct user_role
UPDATE profiles p
SET user_role = 'admin'
WHERE EXISTS (
  SELECT 1 
  FROM admin_roles ar 
  WHERE ar.user_id = p.id
)
AND p.user_role != 'admin';

-- Create or replace safe role check function
CREATE OR REPLACE FUNCTION check_user_role(user_id uuid)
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
GRANT EXECUTE ON FUNCTION check_user_role TO authenticated;

-- Recreate policies to ensure proper access
DROP POLICY IF EXISTS "Users can read own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;

CREATE POLICY "Users can read own profile"
  ON profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (
    CASE 
      WHEN NEW.user_role = OLD.user_role THEN true
      WHEN NEW.user_role = 'admin' THEN
        EXISTS (SELECT 1 FROM admin_roles WHERE user_id = auth.uid())
      ELSE true
    END
  );