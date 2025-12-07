import { supabase } from './supabase';

export const adminApi = {
  // ... (keep existing functions)

  async requestAdminRole(userId: string, role: 'admin' | 'support', reason: string) {
    try {
      const { error } = await supabase
        .from('admin_requests')
        .insert([{
          user_id: userId,
          requested_role: role,
          reason
        }]);

      if (error) throw error;
    } catch (error) {
      console.error('Error requesting admin role:', error);
      throw error;
    }
  },

  async getPendingRequests() {
    try {
      const { data, error } = await supabase
        .from('admin_requests')
        .select(`
          *,
          profiles:user_id (
            username,
            email
          )
        `)
        .eq('status', 'pending');

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching pending requests:', error);
      throw error;
    }
  },

  async approveRequest(requestId: string, reviewerId: string) {
    try {
      const { error } = await supabase.rpc('approve_admin_request', {
        request_id: requestId,
        reviewer_id: reviewerId
      });

      if (error) throw error;
    } catch (error) {
      console.error('Error approving request:', error);
      throw error;
    }
  },

  async rejectRequest(requestId: string, reviewerId: string) {
    try {
      const { error } = await supabase.rpc('reject_admin_request', {
        request_id: requestId,
        reviewer_id: reviewerId
      });

      if (error) throw error;
    } catch (error) {
      console.error('Error rejecting request:', error);
      throw error;
    }
  },

  async toggleUserRole(userId: string, newRole: string) {
    try {
      const { error } = await supabase.rpc('toggle_user_role', {
        user_id: userId,
        new_role: newRole
      });

      if (error) throw error;
    } catch (error) {
      console.error('Error toggling user role:', error);
      throw error;
    }
  },

  async getCurrentRole(userId: string) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('current_role')
        .eq('id', userId)
        .single();

      if (error) throw error;
      return data?.current_role;
    } catch (error) {
      console.error('Error getting current role:', error);
      return null;
    }
  }
};