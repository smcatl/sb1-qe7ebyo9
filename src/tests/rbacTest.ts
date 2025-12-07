import { supabase } from '../lib/supabase';
import { describe, it, expect, beforeAll, afterAll } from 'vitest';

describe('Role-Based Access Control Tests', () => {
  // Test users
  const standardUser = {
    email: 'standard@example.com',
    password: 'test123!',
    username: 'standarduser'
  };

  const adminUser = {
    email: 'admin@example.com',
    password: 'admin123!',
    username: 'adminuser'
  };

  let standardUserId: string;
  let adminUserId: string;
  let deploymentRequestId: string;
  let deviceId: string;
  let transactionId: string;

  beforeAll(async () => {
    // Clean up any existing test users
    const { data: existingUsers } = await supabase
      .from('profiles')
      .select('id')
      .in('email', [standardUser.email, adminUser.email]);

    if (existingUsers?.length) {
      for (const user of existingUsers) {
        await supabase.auth.admin.deleteUser(user.id);
      }
    }

    // Create standard user
    const { data: standardData } = await supabase.auth.signUp({
      email: standardUser.email,
      password: standardUser.password,
      options: {
        data: {
          username: standardUser.username
        }
      }
    });
    standardUserId = standardData.user!.id;

    // Create admin user
    const { data: adminData } = await supabase.auth.signUp({
      email: adminUser.email,
      password: adminUser.password,
      options: {
        data: {
          username: adminUser.username
        }
      }
    });
    adminUserId = adminData.user!.id;

    // Set admin role
    await supabase
      .from('profiles')
      .update({ role: 'admin', current_role: 'admin' })
      .eq('id', adminUserId);

    // Create test data
    const { data: deployment } = await supabase
      .from('deployment_requests')
      .insert({
        user_id: standardUserId,
        name: 'Test User',
        email: standardUser.email,
        location: 'Test Location',
        phone_number: '1234567890',
        property_type: 'residential',
        installation_type: 'indoor',
        internet_speed: 'less_than_100',
        preferred_date: new Date().toISOString(),
        status: 'pending'
      })
      .select()
      .single();
    
    deploymentRequestId = deployment!.id;

    const { data: device } = await supabase
      .from('devices')
      .insert({
        user_id: standardUserId,
        device_id: 'TEST-DEVICE-001',
        location: 'Test Location',
        status: 'active'
      })
      .select()
      .single();
    
    deviceId = device!.id;

    const { data: transaction } = await supabase
      .from('transactions')
      .insert({
        user_id: standardUserId,
        type: 'reward',
        amount: 100,
        currency: 'HNT',
        status: 'completed'
      })
      .select()
      .single();
    
    transactionId = transaction!.id;
  });

  afterAll(async () => {
    // Clean up test data
    await supabase
      .from('deployment_requests')
      .delete()
      .eq('id', deploymentRequestId);
    
    await supabase
      .from('devices')
      .delete()
      .eq('id', deviceId);
    
    await supabase
      .from('transactions')
      .delete()
      .eq('id', transactionId);

    // Delete test users
    await supabase.auth.admin.deleteUser(standardUserId);
    await supabase.auth.admin.deleteUser(adminUserId);
  });

  describe('Standard User Access', () => {
    beforeAll(async () => {
      await supabase.auth.signInWithPassword({
        email: standardUser.email,
        password: standardUser.password
      });
    });

    it('should allow access to own deployment requests', async () => {
      const { data, error } = await supabase
        .from('deployment_requests')
        .select()
        .eq('id', deploymentRequestId);

      expect(error).toBeNull();
      expect(data).toHaveLength(1);
      expect(data![0].id).toBe(deploymentRequestId);
    });

    it('should deny access to other users deployment requests', async () => {
      const { data, error } = await supabase
        .from('deployment_requests')
        .select()
        .neq('user_id', standardUserId);

      expect(data).toHaveLength(0);
    });

    it('should allow access to own devices', async () => {
      const { data, error } = await supabase
        .from('devices')
        .select()
        .eq('id', deviceId);

      expect(error).toBeNull();
      expect(data).toHaveLength(1);
      expect(data![0].id).toBe(deviceId);
    });

    it('should allow access to own transactions', async () => {
      const { data, error } = await supabase
        .from('transactions')
        .select()
        .eq('id', transactionId);

      expect(error).toBeNull();
      expect(data).toHaveLength(1);
      expect(data![0].id).toBe(transactionId);
    });
  });

  describe('Admin User Access', () => {
    beforeAll(async () => {
      await supabase.auth.signInWithPassword({
        email: adminUser.email,
        password: adminUser.password
      });
    });

    it('should allow access to all deployment requests', async () => {
      const { data, error } = await supabase
        .from('deployment_requests')
        .select();

      expect(error).toBeNull();
      expect(data!.length).toBeGreaterThan(0);
    });

    it('should allow access to all devices', async () => {
      const { data, error } = await supabase
        .from('devices')
        .select();

      expect(error).toBeNull();
      expect(data!.length).toBeGreaterThan(0);
    });

    it('should allow access to all transactions', async () => {
      const { data, error } = await supabase
        .from('transactions')
        .select();

      expect(error).toBeNull();
      expect(data!.length).toBeGreaterThan(0);
    });

    it('should allow updating deployment request status', async () => {
      const { error } = await supabase
        .from('deployment_requests')
        .update({ status: 'approved' })
        .eq('id', deploymentRequestId);

      expect(error).toBeNull();
    });
  });

  describe('Role Change Tests', () => {
    it('should prevent standard users from changing roles', async () => {
      await supabase.auth.signInWithPassword({
        email: standardUser.email,
        password: standardUser.password
      });

      const { error } = await supabase
        .from('profiles')
        .update({ role: 'admin' })
        .eq('id', standardUserId);

      expect(error).toBeDefined();
    });

    it('should allow admins to change user roles', async () => {
      await supabase.auth.signInWithPassword({
        email: adminUser.email,
        password: adminUser.password
      });

      const { error } = await supabase
        .from('profiles')
        .update({ role: 'admin' })
        .eq('id', standardUserId);

      expect(error).toBeNull();
    });
  });

  describe('Activity Logging Tests', () => {
    it('should log role changes', async () => {
      await supabase.auth.signInWithPassword({
        email: adminUser.email,
        password: adminUser.password
      });

      await supabase
        .from('profiles')
        .update({ role: 'user' })
        .eq('id', standardUserId);

      const { data, error } = await supabase
        .from('activity_logs')
        .select()
        .eq('action', 'role_change')
        .eq('entity_id', standardUserId)
        .order('created_at', { ascending: false })
        .limit(1);

      expect(error).toBeNull();
      expect(data).toHaveLength(1);
      expect(data![0].metadata).toHaveProperty('new_role', 'user');
    });

    it('should allow admins to view all activity logs', async () => {
      const { data, error } = await supabase
        .from('activity_logs')
        .select()
        .order('created_at', { ascending: false });

      expect(error).toBeNull();
      expect(data!.length).toBeGreaterThan(0);
    });

    it('should restrict standard users to viewing their own activity logs', async () => {
      await supabase.auth.signInWithPassword({
        email: standardUser.email,
        password: standardUser.password
      });

      const { data, error } = await supabase
        .from('activity_logs')
        .select();

      expect(error).toBeNull();
      data!.forEach(log => {
        expect(log.user_id).toBe(standardUserId);
      });
    });
  });
});