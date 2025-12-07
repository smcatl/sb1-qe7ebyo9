-- First, clean up existing user completely
DELETE FROM auth.users WHERE email = 'scohen@skyyield.io';
DELETE FROM auth.identities WHERE email = 'scohen@skyyield.io';

-- Create the user with proper auth setup
INSERT INTO auth.users (
  id,
  instance_id,
  email,
  encrypted_password,
  email_confirmed_at,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at,
  aud,
  role,
  confirmation_token,
  recovery_token,
  email_change_token_current,
  email_change_token_new,
  invited_at,
  is_super_admin,
  phone,
  phone_confirmed_at
) VALUES (
  gen_random_uuid(),
  '00000000-0000-0000-0000-000000000000',
  'scohen@skyyield.io',
  crypt('3buhutuf', gen_salt('bf', 10)),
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
  'authenticated',
  '',
  '',
  '',
  '',
  now(),
  true,
  null,
  now()
);

-- Create identity record
INSERT INTO auth.identities (
  id,
  user_id,
  identity_data,
  provider,
  last_sign_in_at,
  created_at,
  updated_at
)
SELECT 
  id,
  id,
  jsonb_build_object('sub', id::text, 'email', email),
  'email',
  now(),
  now(),
  now()
FROM auth.users 
WHERE email = 'scohen@skyyield.io';

-- Set up admin profile and roles
DO $$ 
DECLARE
  v_user_id uuid;
BEGIN
  -- Get the user ID
  SELECT id INTO v_user_id FROM auth.users WHERE email = 'scohen@skyyield.io';

  -- Delete any existing profile
  DELETE FROM profiles WHERE id = v_user_id;
  
  -- Create profile
  INSERT INTO profiles (
    id,
    username,
    email,
    role,
    current_role,
    created_at,
    updated_at
  ) VALUES (
    v_user_id,
    'syadmin',
    'scohen@skyyield.io',
    'admin',
    'admin',
    now(),
    now()
  );

  -- Delete any existing admin roles
  DELETE FROM admin_roles WHERE user_id = v_user_id;

  -- Grant super admin role
  INSERT INTO admin_roles (
    user_id,
    role,
    permissions,
    created_at
  ) VALUES (
    v_user_id,
    'super_admin',
    jsonb_build_object(
      'users', jsonb_build_object('view', true, 'edit', true, 'delete', true),
      'devices', jsonb_build_object('view', true, 'edit', true, 'delete', true),
      'transactions', jsonb_build_object('view', true, 'edit', true, 'delete', true),
      'settings', jsonb_build_object('view', true, 'edit', true)
    ),
    now()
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