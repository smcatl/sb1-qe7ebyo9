-- Enhance activity_logs table with additional fields
ALTER TABLE activity_logs
ADD COLUMN IF NOT EXISTS severity text CHECK (severity IN ('info', 'warning', 'error')) DEFAULT 'info',
ADD COLUMN IF NOT EXISTS ip_address text,
ADD COLUMN IF NOT EXISTS user_agent text;

-- Create index for better query performance
CREATE INDEX IF NOT EXISTS idx_activity_logs_action_type 
ON activity_logs(action, entity_type);

CREATE INDEX IF NOT EXISTS idx_activity_logs_timestamp 
ON activity_logs(created_at DESC);

-- Create function to log activity with context
CREATE OR REPLACE FUNCTION log_activity(
  p_user_id uuid,
  p_action text,
  p_entity_type text,
  p_entity_id uuid,
  p_severity text DEFAULT 'info',
  p_metadata jsonb DEFAULT '{}'::jsonb
)
RETURNS uuid
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
DECLARE
  v_log_id uuid;
BEGIN
  INSERT INTO activity_logs (
    user_id,
    action,
    entity_type,
    entity_id,
    severity,
    metadata,
    created_at
  ) VALUES (
    p_user_id,
    p_action,
    p_entity_type,
    p_entity_id,
    p_severity,
    p_metadata || jsonb_build_object(
      'timestamp', now(),
      'ip_address', current_setting('request.headers')::jsonb->>'x-real-ip',
      'user_agent', current_setting('request.headers')::jsonb->>'user-agent'
    ),
    now()
  )
  RETURNING id INTO v_log_id;

  RETURN v_log_id;
END;
$$;

-- Create trigger function for role changes
CREATE OR REPLACE FUNCTION log_role_changes()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  IF OLD.role IS DISTINCT FROM NEW.role OR 
     OLD.current_role IS DISTINCT FROM NEW.current_role THEN
    PERFORM log_activity(
      auth.uid(),
      'role_change',
      'profiles',
      NEW.id,
      'info',
      jsonb_build_object(
        'old_role', OLD.role,
        'new_role', NEW.role,
        'old_current_role', OLD.current_role,
        'new_current_role', NEW.current_role
      )
    );
  END IF;
  RETURN NEW;
END;
$$;

-- Create trigger for role changes
DROP TRIGGER IF EXISTS log_role_changes_trigger ON profiles;
CREATE TRIGGER log_role_changes_trigger
  AFTER UPDATE OF role, current_role
  ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION log_role_changes();

-- Create trigger function for deployment requests
CREATE OR REPLACE FUNCTION log_deployment_requests()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    PERFORM log_activity(
      NEW.user_id,
      'deployment_request_created',
      'deployment_requests',
      NEW.id,
      'info',
      jsonb_build_object(
        'location', NEW.location,
        'property_type', NEW.property_type,
        'installation_type', NEW.installation_type
      )
    );
  ELSIF TG_OP = 'UPDATE' AND OLD.status IS DISTINCT FROM NEW.status THEN
    PERFORM log_activity(
      auth.uid(),
      'deployment_request_' || lower(NEW.status),
      'deployment_requests',
      NEW.id,
      CASE NEW.status
        WHEN 'approved' THEN 'info'
        WHEN 'rejected' THEN 'warning'
        ELSE 'info'
      END,
      jsonb_build_object(
        'old_status', OLD.status,
        'new_status', NEW.status,
        'user_id', NEW.user_id
      )
    );
  END IF;
  RETURN NEW;
END;
$$;

-- Create triggers for deployment requests
DROP TRIGGER IF EXISTS log_deployment_requests_trigger ON deployment_requests;
CREATE TRIGGER log_deployment_requests_trigger
  AFTER INSERT OR UPDATE
  ON deployment_requests
  FOR EACH ROW
  EXECUTE FUNCTION log_deployment_requests();

-- Create trigger function for login attempts
CREATE OR REPLACE FUNCTION log_auth_events()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  PERFORM log_activity(
    NEW.id,
    CASE TG_OP
      WHEN 'INSERT' THEN 'user_created'
      WHEN 'UPDATE' THEN 
        CASE
          WHEN NEW.last_sign_in_at IS DISTINCT FROM OLD.last_sign_in_at THEN 'user_login'
          ELSE 'user_updated'
        END
    END,
    'auth.users',
    NEW.id,
    'info',
    jsonb_build_object(
      'email', NEW.email,
      'last_sign_in_at', NEW.last_sign_in_at
    )
  );
  RETURN NEW;
END;
$$;

-- Create trigger for auth events
DROP TRIGGER IF EXISTS log_auth_events_trigger ON auth.users;
CREATE TRIGGER log_auth_events_trigger
  AFTER INSERT OR UPDATE
  ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION log_auth_events();

-- Grant necessary permissions
GRANT EXECUTE ON FUNCTION log_activity TO authenticated;

-- Create view for recent activity
CREATE OR REPLACE VIEW recent_activity AS
SELECT 
  al.id,
  al.action,
  al.entity_type,
  al.severity,
  al.created_at,
  p.username as user_name,
  al.metadata
FROM activity_logs al
JOIN profiles p ON p.id = al.user_id
ORDER BY al.created_at DESC
LIMIT 100;

-- Enable RLS on activity_logs
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;

-- Create policies for activity_logs
CREATE POLICY "Users can view own activity logs"
  ON activity_logs
  FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Admins can view all activity logs"
  ON activity_logs
  FOR SELECT
  TO authenticated
  USING (has_admin_access(auth.uid()));