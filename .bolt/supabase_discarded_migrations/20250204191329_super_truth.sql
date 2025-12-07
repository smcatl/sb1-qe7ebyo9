-- First, add current_role column with proper syntax
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'profiles' AND column_name = 'current_role'
  ) THEN
    ALTER TABLE profiles ADD COLUMN current_role text DEFAULT 'user';
  END IF;
END $$;

-- First, clean up any existing records for this user
DO $$ 
DECLARE
  v_user_id uuid;
BEGIN
  -- Get the user ID
  SELECT id INTO v_user_id FROM auth.users WHERE email = 'scohen@skyyield.io';

  IF v_user_id IS NOT NULL THEN
    -- Remove existing profile
    DELETE FROM profiles WHERE id = v_user_id;
    
    -- Remove existing admin roles
    DELETE FROM admin_roles WHERE user_id = v_user_id;
    
    -- Remove existing admin requests
    DELETE FROM admin_requests WHERE user_id = v_user_id;
  END IF;
END $$;

-- Create the user account with proper role metadata
INSERT INTO auth.users (
  instance_id,
  email,
  encrypted_password,
  email_confirmed_at,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at,
  aud,
  role
) VALUES (
  '00000000-0000-0000-0000-000000000000',
  'scohen@skyyield.io',
  crypt('3buhutuf', gen_salt('bf')),
  now(),
  jsonb_build_object(
    'provider', 'email',
    'providers', array['email'],
    'role', 'super_admin'
  ),
  jsonb_build_object(
    'username', 'syadmin',
    'role', 'super_admin'
  ),
  now(),
  now(),
  'authenticated',
  'authenticated'
);

-- Set up admin profile and roles
DO $$ 
DECLARE
  v_user_id uuid;
BEGIN
  -- Get the user ID
  SELECT id INTO v_user_id FROM auth.users WHERE email = 'scohen@skyyield.io';

  -- Create profile with admin role
  INSERT INTO profiles (
    id,
    username,
    email,
    role,
    current_role
  ) VALUES (
    v_user_id,
    'syadmin',
    'scohen@skyyield.io',
    'admin',
    'admin'
  );

  -- Grant super admin role
  INSERT INTO admin_roles (
    user_id,
    role,
    permissions
  ) VALUES (
    v_user_id,
    'super_admin',
    jsonb_build_object(
      'users', jsonb_build_object('view', true, 'edit', true, 'delete', true),
      'devices', jsonb_build_object('view', true, 'edit', true, 'delete', true),
      'transactions', jsonb_build_object('view', true, 'edit', true, 'delete', true),
      'settings', jsonb_build_object('view', true, 'edit', true)
    )
  );

  -- Log the action
  INSERT INTO activity_logs (
    user_id,
    action,
    entity_type,
    entity_id,
    metadata
  ) VALUES (
    v_user_id,
    'super_admin_created',
    'profiles',
    v_user_id,
    jsonb_build_object(
      'email', 'scohen@skyyield.io',
      'role', 'super_admin',
      'timestamp', now()
    )
  );
END $$;