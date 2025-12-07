-- Enable RLS on tables
ALTER TABLE devices ENABLE ROW LEVEL SECURITY;
ALTER TABLE earnings ENABLE ROW LEVEL SECURITY;
ALTER TABLE payouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Users can access own devices" ON devices;
DROP POLICY IF EXISTS "Admins can access all devices" ON devices;
DROP POLICY IF EXISTS "Users can access own earnings" ON earnings;
DROP POLICY IF EXISTS "Admins can access all earnings" ON earnings;
DROP POLICY IF EXISTS "Users can access own payouts" ON payouts;
DROP POLICY IF EXISTS "Admins can access all payouts" ON payouts;
DROP POLICY IF EXISTS "Users can access own transactions" ON transactions;
DROP POLICY IF EXISTS "Admins can access all transactions" ON transactions;

-- Devices policies
CREATE POLICY "Users can access own devices"
  ON devices
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can access all devices"
  ON devices
  FOR ALL
  TO authenticated
  USING (has_admin_access(auth.uid()));

-- Earnings policies
CREATE POLICY "Users can access own earnings"
  ON earnings
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can access all earnings"
  ON earnings
  FOR ALL
  TO authenticated
  USING (has_admin_access(auth.uid()));

-- Payouts policies
CREATE POLICY "Users can access own payouts"
  ON payouts
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can access all payouts"
  ON payouts
  FOR ALL
  TO authenticated
  USING (has_admin_access(auth.uid()));

-- Transactions policies
CREATE POLICY "Users can access own transactions"
  ON transactions
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can access all transactions"
  ON transactions
  FOR ALL
  TO authenticated
  USING (has_admin_access(auth.uid()));

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_devices_user_id ON devices(user_id);
CREATE INDEX IF NOT EXISTS idx_earnings_user_id ON earnings(user_id);
CREATE INDEX IF NOT EXISTS idx_payouts_user_id ON payouts(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON transactions(user_id);

-- Create composite indexes for common queries
CREATE INDEX IF NOT EXISTS idx_devices_user_status ON devices(user_id, status);
CREATE INDEX IF NOT EXISTS idx_earnings_user_date ON earnings(user_id, earned_at);
CREATE INDEX IF NOT EXISTS idx_payouts_user_status ON payouts(user_id, status);
CREATE INDEX IF NOT EXISTS idx_transactions_user_date ON transactions(user_id, created_at);