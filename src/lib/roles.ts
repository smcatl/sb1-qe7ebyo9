import { supabase } from './supabase';

export const roles = {
  /**
   * Check user's role and permissions
   */
  async checkUserRole(userId: string) {
    try {
      const { data, error } = await supabase
        .rpc('check_user_role', {
          user_id: userId
        });

      if (error) throw error;

      return {
        role: data?.role || 'user',
        currentRole: data?.current_role || 'user',
        hasAdminAccess: !!data?.has_admin_access
      };
    } catch (error) {
      console.error('Error checking user role:', error);
      return {
        role: 'user',
        currentRole: 'user',
        hasAdminAccess: false
      };
    }
  },

  /**
   * Update a user's role (super admin only)
   */
  async updateRole(targetUserId: string, newRole: 'user' | 'admin' | 'super_admin'): Promise<boolean> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      const { error } = await supabase
        .rpc('update_user_role', {
          target_user_id: targetUserId,
          new_role: newRole,
          admin_user_id: user.id
        });

      if (error) throw error;
      return true;
    } catch (error) {
      console.error('Error updating role:', error);
      return false;
    }
  },

  /**
   * Request a role change
   */
  async requestRoleChange(userId: string, requestedRole: 'admin' | 'super_admin', reason: string) {
    try {
      const { error } = await supabase
        .from('admin_requests')
        .insert([{
          user_id: userId,
          requested_role: requestedRole,
          reason
        }]);

      if (error) throw error;
      return true;
    } catch (error) {
      console.error('Error requesting role change:', error);
      return false;
    }
  }
};