-- Create role_assignments table
CREATE TABLE IF NOT EXISTS role_assignments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  role text NOT NULL CHECK (role IN ('user', 'admin', 'super_admin')),
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE role_assignments ENABLE ROW LEVEL SECURITY;

-- Create policies for role_assignments
CREATE POLICY "Users can read own role assignments"
  ON role_assignments
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can read all role assignments"
  ON role_assignments
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 
      FROM admin_roles ar 
      WHERE ar.user_id = auth.uid()
    )
  );

CREATE POLICY "Super admins can manage role assignments"
  ON role_assignments
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 
      FROM admin_roles ar 
      WHERE ar.user_id = auth.uid() 
      AND ar.role = 'super_admin'
    )
  );

-- Create function to assign role
CREATE OR REPLACE FUNCTION assign_role(
  target_user_id uuid,
  new_role text,
  admin_user_id uuid
)
RETURNS void
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  -- Check if admin user has permission
  IF NOT EXISTS (
    SELECT 1 
    FROM admin_roles 
    WHERE user_id = admin_user_id
    AND role = 'super_admin'
  ) THEN
    RAISE EXCEPTION 'Only super admins can assign roles';
  END IF;

  -- Insert or update role assignment
  INSERT INTO role_assignments (user_id, role)
  VALUES (target_user_id, new_role)
  ON CONFLICT (user_id) 
  DO UPDATE SET role = EXCLUDED.role;

  -- Log the change
  INSERT INTO activity_logs (
    user_id,
    action,
    entity_type,
    entity_id,
    metadata
  ) VALUES (
    admin_user_id,
    'role_assignment',
    'role_assignments',
    target_user_id,
    jsonb_build_object(
      'new_role', new_role,
      'assigned_at', now()
    )
  );
END;
$$;

-- Grant execute permission
GRANT EXECUTE ON FUNCTION assign_role TO authenticated;

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_role_assignments_user_id 
ON role_assignments(user_id);

-- Create index for role-based queries
CREATE INDEX IF NOT EXISTS idx_role_assignments_role 
ON role_assignments(role);