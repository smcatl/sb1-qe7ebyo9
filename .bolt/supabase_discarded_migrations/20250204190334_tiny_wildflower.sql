-- Enable RLS on deployment_requests table
ALTER TABLE deployment_requests ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Users can view own deployment requests" ON deployment_requests;
DROP POLICY IF EXISTS "Users can create deployment requests" ON deployment_requests;
DROP POLICY IF EXISTS "Admins can view all deployment requests" ON deployment_requests;
DROP POLICY IF EXISTS "Admins can manage all deployment requests" ON deployment_requests;

-- Create policy for users to view their own requests
CREATE POLICY "Users can view own deployment requests"
  ON deployment_requests
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Create policy for users to create deployment requests
CREATE POLICY "Users can create deployment requests"
  FOR INSERT
  ON deployment_requests
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Create policy for admins to view all requests
CREATE POLICY "Admins can view all deployment requests"
  ON deployment_requests
  FOR SELECT
  TO authenticated
  USING (
    has_admin_access(auth.uid())
  );

-- Create policy for admins to manage all requests
CREATE POLICY "Admins can manage all deployment requests"
  ON deployment_requests
  FOR ALL
  TO authenticated
  USING (
    has_admin_access(auth.uid())
  );

-- Create index for better performance
CREATE INDEX IF NOT EXISTS idx_deployment_requests_user_id 
ON deployment_requests(user_id);

-- Create index for status-based queries
CREATE INDEX IF NOT EXISTS idx_deployment_requests_status 
ON deployment_requests(status);