-- Add user_role column if it doesn't exist and set constraints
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

-- Update policies to ensure user_role access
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
  USING (auth.uid() = id);

-- Add index for faster role lookups
CREATE INDEX IF NOT EXISTS idx_profiles_user_role 
ON profiles(user_role);

-- Ensure all existing profiles have a user_role
UPDATE profiles 
SET user_role = 'user' 
WHERE user_role IS NULL;