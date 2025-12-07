import { supabase } from '../lib/supabase';
import { describe, it, expect, beforeAll, afterAll } from 'vitest';

describe('Authentication & Authorization Tests', () => {
  const testUser = {
    email: 'test@example.com',
    password: 'testPassword123!',
    username: 'testuser'
  };

  const testAdmin = {
    email: 'admin@example.com',
    password: 'adminPassword123!',
    username: 'testadmin'
  };

  let userId: string | undefined;
  let adminId: string | undefined;

  beforeAll(async () => {
    // Clean up any existing test users
    const { data: existingUsers } = await supabase
      .from('profiles')
      .select('id')
      .in('email', [testUser.email, testAdmin.email]);

    if (existingUsers?.length) {
      for (const user of existingUsers) {
        await supabase.auth.admin.deleteUser(user.id);
      }
    }
  });

  afterAll(async () => {
    // Clean up test users
    if (userId) await supabase.auth.admin.deleteUser(userId);
    if (adminId) await supabase.auth.admin.deleteUser(adminId);
  });

  it('should create a new user with default role', async () => {
    const { data: authData, error: signUpError } = await supabase.auth.signUp({
      email: testUser.email,
      password: testUser.password,
      options: {
        data: {
          username: testUser.username
        }
      }
    });

    expect(signUpError).toBeNull();
    expect(authData.user).toBeDefined();
    userId = authData.user?.id;

    // Check profile was created with default role
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    expect(profileError).toBeNull();
    expect(profile.role).toBe('user');
    expect(profile.username).toBe(testUser.username);
  });

  it('should create an admin user', async () => {
    const { data: authData, error: signUpError } = await supabase.auth.signUp({
      email: testAdmin.email,
      password: testAdmin.password,
      options: {
        data: {
          username: testAdmin.username
        }
      }
    });

    expect(signUpError).toBeNull();
    expect(authData.user).toBeDefined();
    adminId = authData.user?.id;

    // Update profile to admin role
    const { error: updateError } = await supabase
      .from('profiles')
      .update({ role: 'admin' })
      .eq('id', adminId);

    expect(updateError).toBeNull();

    // Verify admin role
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', adminId)
      .single();

    expect(profileError).toBeNull();
    expect(profile.role).toBe('admin');
  });

  it('should allow admin to access user data', async () => {
    // Sign in as admin
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: testAdmin.email,
      password: testAdmin.password
    });

    expect(signInError).toBeNull();

    // Try to access user data
    const { data: users, error: usersError } = await supabase
      .from('profiles')
      .select('*');

    expect(usersError).toBeNull();
    expect(users).toBeDefined();
    expect(users.length).toBeGreaterThan(0);
  });

  it('should restrict regular user from accessing other user data', async () => {
    // Sign in as regular user
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: testUser.email,
      password: testUser.password
    });

    expect(signInError).toBeNull();

    // Try to access all user data
    const { data: users, error: usersError } = await supabase
      .from('profiles')
      .select('*');

    // Should only return the user's own profile
    expect(usersError).toBeNull();
    expect(users).toBeDefined();
    expect(users.length).toBe(1);
    expect(users[0].id).toBe(userId);
  });

  it('should allow user to update their own profile', async () => {
    // Sign in as regular user
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: testUser.email,
      password: testUser.password
    });

    expect(signInError).toBeNull();

    // Update own profile
    const newUsername = 'updateduser';
    const { error: updateError } = await supabase
      .from('profiles')
      .update({ username: newUsername })
      .eq('id', userId);

    expect(updateError).toBeNull();

    // Verify update
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('username')
      .eq('id', userId)
      .single();

    expect(profileError).toBeNull();
    expect(profile.username).toBe(newUsername);
  });

  it('should prevent user from changing their own role', async () => {
    // Sign in as regular user
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: testUser.email,
      password: testUser.password
    });

    expect(signInError).toBeNull();

    // Attempt to update role to admin
    const { error: updateError } = await supabase
      .from('profiles')
      .update({ role: 'admin' })
      .eq('id', userId);

    expect(updateError).toBeDefined();
  });

  it('should allow admin to change user roles', async () => {
    // Sign in as admin
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: testAdmin.email,
      password: testAdmin.password
    });

    expect(signInError).toBeNull();

    // Update user's role
    const { error: updateError } = await supabase
      .from('profiles')
      .update({ role: 'admin' })
      .eq('id', userId);

    expect(updateError).toBeNull();

    // Verify role change
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', userId)
      .single();

    expect(profileError).toBeNull();
    expect(profile.role).toBe('admin');
  });
});