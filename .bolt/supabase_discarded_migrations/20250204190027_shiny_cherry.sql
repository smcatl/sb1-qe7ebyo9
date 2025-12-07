/*
  # Add admin_requests table

  1. New Tables
    - `admin_requests`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `requested_role` (text)
      - `status` (text)
      - `reason` (text)
      - `reviewed_by` (uuid, references auth.users)
      - `reviewed_at` (timestamptz)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS
    - Add policies for users and admins
    - Add functions for request management
*/

-- Create admin_requests table
CREATE TABLE IF NOT EXISTS admin_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  requested_role text NOT NULL CHECK (requested_role IN ('admin', 'super_admin')),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  reason text,
  reviewed_by uuid REFERENCES auth.users(id),
  reviewed_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE admin_requests ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view their own requests"
  ON admin_requests
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create requests"
  ON admin_requests
  FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = user_id AND
    NOT EXISTS (
      SELECT 1 FROM admin_requests
      WHERE user_id = auth.uid() AND status = 'pending'
    )
  );

CREATE POLICY "Admins can view all requests"
  ON admin_requests
  FOR SELECT
  TO authenticated
  USING (has_admin_access(auth.uid()));

CREATE POLICY "Super admins can manage requests"
  ON admin_requests
  FOR UPDATE
  TO authenticated
  USING (is_super_admin(auth.uid()));

-- Create function to check for pending requests
CREATE OR REPLACE FUNCTION has_pending_role_request(user_id uuid)
RETURNS boolean
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
STABLE
AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM admin_requests
    WHERE user_id = $1 AND status = 'pending'
  );
END;
$$;

-- Create function to handle request approval
CREATE OR REPLACE FUNCTION approve_role_request(request_id uuid, reviewer_id uuid)
RETURNS void
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
DECLARE
  v_user_id uuid;
  v_requested_role text;
BEGIN
  -- Check if reviewer is super admin
  IF NOT is_super_admin(reviewer_id) THEN
    RAISE EXCEPTION 'Only super admins can approve role requests';
  END IF;

  -- Get request details
  SELECT user_id, requested_role INTO v_user_id, v_requested_role
  FROM admin_requests
  WHERE id = request_id AND status = 'pending';

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Invalid or already processed request';
  END IF;

  -- Update request status
  UPDATE admin_requests
  SET status = 'approved',
      reviewed_by = reviewer_id,
      reviewed_at = now()
  WHERE id = request_id;

  -- Update user's role
  UPDATE profiles
  SET role = v_requested_role
  WHERE id = v_user_id;

  -- Log the action
  INSERT INTO activity_logs (
    user_id,
    action,
    entity_type,
    entity_id,
    metadata
  ) VALUES (
    reviewer_id,
    'approve_role_request',
    'admin_requests',
    request_id,
    jsonb_build_object(
      'approved_user', v_user_id,
      'role', v_requested_role,
      'timestamp', now()
    )
  );
END;
$$;

-- Create function to handle request rejection
CREATE OR REPLACE FUNCTION reject_role_request(request_id uuid, reviewer_id uuid)
RETURNS void
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  -- Check if reviewer is super admin
  IF NOT is_super_admin(reviewer_id) THEN
    RAISE EXCEPTION 'Only super admins can reject role requests';
  END IF;

  -- Update request status
  UPDATE admin_requests
  SET status = 'rejected',
      reviewed_by = reviewer_id,
      reviewed_at = now()
  WHERE id = request_id AND status = 'pending';

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Invalid or already processed request';
  END IF;
END;
$$;

-- Grant execute permissions
GRANT EXECUTE ON FUNCTION has_pending_role_request TO authenticated;
GRANT EXECUTE ON FUNCTION approve_role_request TO authenticated;
GRANT EXECUTE ON FUNCTION reject_role_request TO authenticated;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_admin_requests_user_id 
ON admin_requests(user_id);

CREATE INDEX IF NOT EXISTS idx_admin_requests_status 
ON admin_requests(status);

CREATE INDEX IF NOT EXISTS idx_admin_requests_reviewed_by 
ON admin_requests(reviewed_by);