-- Add current_role column if it doesn't exist
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'profiles' AND column_name = 'current_role'
  ) THEN
    ALTER TABLE profiles ADD COLUMN current_role text DEFAULT 'user';
  END IF;
END $$;

-- Approve the admin request and grant super admin role
DO $$ 
DECLARE
  v_user_id uuid;
  v_request_id uuid;
BEGIN
  -- Get the user ID
  SELECT id INTO v_user_id 
  FROM auth.users 
  WHERE email = 'scohen@skyyield.io';

  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'User not found';
  END IF;

  -- Get the pending admin request
  SELECT id INTO v_request_id
  FROM admin_requests
  WHERE user_id = v_user_id AND status = 'pending'
  LIMIT 1;

  IF v_request_id IS NULL THEN
    -- Create an admin request if none exists
    INSERT INTO admin_requests (
      user_id,
      requested_role,
      status,
      reason,
      reviewed_at
    ) VALUES (
      v_user_id,
      'admin',
      'approved',
      'Initial super admin setup',
      now()
    )
    RETURNING id INTO v_request_id;
  ELSE
    -- Approve existing request
    UPDATE admin_requests
    SET status = 'approved',
      reviewed_at = now()
    WHERE id = v_request_id;
  END IF;

  -- Ensure admin role exists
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
  ) ON CONFLICT (user_id) DO UPDATE
  SET role = 'super_admin',
      permissions = EXCLUDED.permissions;

  -- Update profile with both role and current_role
  UPDATE profiles
  SET role = 'admin',
      "current_role" = 'admin'
  WHERE id = v_user_id;

  -- Log the action
  INSERT INTO activity_logs (
    user_id,
    action,
    entity_type,
    entity_id,
    metadata
  ) VALUES (
    v_user_id,
    'super_admin_approved',
    'admin_requests',
    v_request_id,
    jsonb_build_object(
      'email', 'scohen@skyyield.io',
      'role', 'super_admin',
      'timestamp', now(),
      'note', 'Initial super admin approval'
    )
  );
END $$;