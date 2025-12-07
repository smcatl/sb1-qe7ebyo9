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

    -- Delete the user
    DELETE FROM auth.users WHERE id = v_user_id;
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
  role,
  confirmation_token,
  recovery_token,
  email_change_token_current,
  email_change_token_new,
  invited_at,
  is_super_admin,
  phone,
  phone_confirmed_at,
  confirmed_at
) VALUES (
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
  null,
  now()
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

  -- Create identity record
  INSERT INTO auth.identities (
    id,
    user_id,
    identity_data,
    provider,
    last_sign_in_at,
    created_at,
    updated_at
  ) VALUES (
    v_user_id,
    v_user_id,
    jsonb_build_object('sub', v_user_id::text, 'email', 'scohen@skyyield.io'),
    'email',
    now(),
    now(),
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